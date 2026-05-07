const Resume = require("../models/Resume");
const Skill  = require("../models/Skill");
const path   = require("path");
const fs     = require("fs");
const pdfParse = require("pdf-parse");
const axios  = require("axios");

const uploadsDir = path.join(__dirname, "../uploads");
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });

/* ── Groq helper ─────────────────────────────────────────── */
const groqChat = async (prompt) => {
  const res = await axios.post(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.3,
    },
    { headers: { Authorization: `Bearer ${process.env.GROQ_API_KEY}`, "Content-Type": "application/json" } }
  );
  return res.data.choices[0].message.content.trim();
};

/* ── AI ATS Analysis ─────────────────────────────────────── */
async function analyzeWithAI(text) {
  const prompt = `You are an expert ATS (Applicant Tracking System) resume analyzer.

Analyze this resume text and return ONLY a valid JSON object. No markdown, no explanation.

Resume text:
"""
${text.substring(0, 3000)}
"""

Return this exact JSON structure:
{
  "atsScore": <number 0-100>,
  "skills": ["skill1", "skill2"],
  "strongPoints": ["point1", "point2"],
  "weakPoints": ["point1", "point2"],
  "missingKeywords": ["keyword1", "keyword2"],
  "keywords": ["keyword1", "keyword2"],
  "suggestions": ["suggestion1", "suggestion2"],
  "aiSummary": "2-3 sentence summary of the resume strength",
  "jobCategory": "Frontend/Backend/Full Stack/Data Science/etc",
  "sectionScores": {
    "contact": <0-100>,
    "education": <0-100>,
    "experience": <0-100>,
    "skills": <0-100>,
    "projects": <0-100>,
    "formatting": <0-100>
  }
}`;

  try {
    const raw = await groqChat(prompt);
    const cleaned = raw.replace(/```json|```/g, "").trim();
    return JSON.parse(cleaned);
  } catch (err) {
    console.error("AI analysis failed, using fallback:", err.message);
    return fallbackAnalysis(text);
  }
}

/* ── Fallback (no AI) ────────────────────────────────────── */
function fallbackAnalysis(text) {
  const lower = text.toLowerCase();
  const SKILL_LIST = [
    "javascript","react","node.js","python","java","c++","c","html","css",
    "mongodb","mysql","postgresql","aws","docker","git","typescript",
    "vue.js","angular","express","redux","graphql","rest api","machine learning",
    "next.js","tailwind","figma","linux","kubernetes","redis","spring boot",
  ];
  const skills = SKILL_LIST.filter((s) => lower.includes(s));
  let score = 0;
  if (text.length > 800)  score += 15;
  if (skills.length >= 3) score += 25;
  if (lower.includes("@")) score += 10;
  if (lower.includes("education") || lower.includes("degree")) score += 15;
  if (lower.includes("experience") || lower.includes("work")) score += 15;
  if (lower.includes("project")) score += 10;
  if (lower.includes("github") || lower.includes("linkedin")) score += 10;

  return {
    atsScore: Math.min(100, score),
    skills,
    strongPoints: skills.length > 3 ? ["Good technical skills coverage"] : [],
    weakPoints: skills.length < 3 ? ["Limited technical skills detected"] : [],
    missingKeywords: ["REST APIs", "System Design", "CI/CD"],
    keywords: skills,
    suggestions: [
      "Add measurable achievements with numbers",
      "Include GitHub/LinkedIn links",
      "Add a professional summary section",
    ],
    aiSummary: "Resume analyzed with basic scoring. Upload a detailed resume for AI-powered insights.",
    jobCategory: "Software Development",
    sectionScores: {
      contact:    lower.includes("@") ? 80 : 20,
      education:  lower.includes("education") ? 80 : 20,
      experience: lower.includes("experience") ? 80 : 20,
      skills:     skills.length > 3 ? 80 : 40,
      projects:   lower.includes("project") ? 80 : 20,
      formatting: text.length > 500 ? 70 : 40,
    },
  };
}

/* ── Upload & Analyze ────────────────────────────────────── */
exports.uploadResume = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    const { originalname, filename, size, mimetype } = req.file;

    if (mimetype !== "application/pdf") {
      fs.unlinkSync(req.file.path);
      return res.status(400).json({ message: "Only PDF files are allowed" });
    }

    // Extract text
    let extractedText = "";
    try {
      const buf = fs.readFileSync(req.file.path);
      const parsed = await pdfParse(buf);
      extractedText = parsed.text;
    } catch (e) {
      console.error("PDF parse error:", e.message);
    }

    // AI Analysis
    const analysis = await analyzeWithAI(extractedText || "");

    // Delete old resume record
    const old = await Resume.findOne({ userId: req.user._id });
    if (old) {
      const oldPath = path.join(__dirname, "..", old.filePath);
      if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      await Resume.deleteOne({ userId: req.user._id });
    }

    // Save new resume
    const resume = await Resume.create({
      userId:        req.user._id,
      fileName:      originalname,
      filePath:      `/uploads/${filename}`,
      fileSize:      size,
      extractedText,
      ...analysis,
    });

    // Auto-sync extracted skills to Skills collection
    if (analysis.skills?.length) {
      for (const skillName of analysis.skills) {
        const exists = await Skill.findOne({
          userId: req.user._id,
          skillName: { $regex: new RegExp(`^${skillName}$`, "i") },
        });
        if (!exists) {
          await Skill.create({
            userId:     req.user._id,
            skillName:  skillName.charAt(0).toUpperCase() + skillName.slice(1),
            level:      60,
            category:   "Programming",
            experience: "Intermediate",
          });
        }
      }
    }

    res.status(201).json({ success: true, resume });
  } catch (err) {
    console.error("Upload error:", err);
    if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
    res.status(500).json({ message: err.message });
  }
};

/* ── Get Resume ──────────────────────────────────────────── */
exports.getResume = async (req, res) => {
  try {
    const resume = await Resume.findOne({ userId: req.user._id });
    if (!resume) return res.status(404).json({ message: "No resume found" });
    res.json({ success: true, resume });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* ── Re-analyze existing resume ─────────────────────────── */
exports.analyzeResume = async (req, res) => {
  try {
    const resume = await Resume.findOne({ userId: req.user._id });
    if (!resume) return res.status(404).json({ message: "No resume found" });

    const analysis = await analyzeWithAI(resume.extractedText || "");
    Object.assign(resume, analysis);
    await resume.save();

    res.json({ success: true, resume });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* ── Delete Resume ───────────────────────────────────────── */
exports.deleteResume = async (req, res) => {
  try {
    const resume = await Resume.findOneAndDelete({ userId: req.user._id });
    if (!resume) return res.status(404).json({ message: "No resume found" });
    const fp = path.join(__dirname, "..", resume.filePath);
    if (fs.existsSync(fp)) fs.unlinkSync(fp);
    res.json({ success: true, message: "Resume deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
