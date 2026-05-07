const axios = require("axios");
const QuizResult = require("../models/QuizResult");

const groq = (messages) =>
  axios.post(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      model: "llama-3.3-70b-versatile",
      messages,
      temperature: 0.9,
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
    }
  );

exports.generateQuestions = async (req, res) => {
  const { language, difficulty, category } = req.body;

  if (!language || !difficulty || !category) {
    return res.status(400).json({ message: "language, difficulty, and category are required" });
  }

  const prompt = `Generate exactly 10 multiple choice interview questions for:
- Language/Technology: ${language}
- Difficulty: ${difficulty}
- Category: ${category}

Return ONLY a valid JSON array. No markdown, no explanation, no code fences. Format:
[
  {
    "question": "question text",
    "options": ["option A", "option B", "option C", "option D"],
    "answer": "correct option text exactly as written in options",
    "explanation": "brief explanation of the correct answer"
  }
]`;

  try {
    const response = await groq([{ role: "user", content: prompt }]);
    const raw = response.data.choices[0].message.content;
    const cleaned = raw.replace(/```json|```/g, "").trim();
    const questions = JSON.parse(cleaned);
    res.json({ questions });
  } catch (err) {
    console.error("Groq error:", err.response?.data || err.message);
    res.status(500).json({ message: "Failed to generate questions" });
  }
};

exports.saveResult = async (req, res) => {
  try {
    const { language, difficulty, category, score, total, weakTopics } = req.body;
    const percentage = Math.round((score / total) * 100);

    const result = await QuizResult.create({
      userId: req.user._id,
      language,
      difficulty,
      category,
      score,
      total,
      percentage,
      weakTopics: weakTopics || [],
    });

    res.status(201).json({ success: true, result });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getStats = async (req, res) => {
  try {
    const results = await QuizResult.find({ userId: req.user._id }).sort({ createdAt: -1 });

    if (!results.length) {
      return res.json({ quizzesCompleted: 0, averageScore: 0, strongest: "N/A", weakest: "N/A", accuracy: 0, history: [] });
    }

    const averageScore = Math.round(results.reduce((sum, r) => sum + r.percentage, 0) / results.length);

    const categoryScores = {};
    results.forEach((r) => {
      if (!categoryScores[r.category]) categoryScores[r.category] = [];
      categoryScores[r.category].push(r.percentage);
    });

    const categoryAvg = Object.entries(categoryScores).map(([cat, scores]) => ({
      cat,
      avg: Math.round(scores.reduce((a, b) => a + b, 0) / scores.length),
    }));

    categoryAvg.sort((a, b) => b.avg - a.avg);
    const strongest = categoryAvg[0]?.cat || "N/A";
    const weakest = categoryAvg[categoryAvg.length - 1]?.cat || "N/A";

    res.json({
      quizzesCompleted: results.length,
      averageScore,
      strongest,
      weakest,
      accuracy: averageScore,
      history: results.slice(0, 10),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.mockInterview = async (req, res) => {
  const { language, history } = req.body;

  const messages = [
    {
      role: "system",
      content: `You are a professional technical interviewer conducting a ${language} interview. Ask one question at a time. Be concise and professional. After the candidate answers, ask a relevant follow-up or move to the next topic.`,
    },
    ...history.map((m) => ({
      role: m.role === "ai" ? "assistant" : "user",
      content: m.text,
    })),
  ];

  if (history.length === 0) {
    messages.push({ role: "user", content: "Start the interview." });
  }

  try {
    const response = await groq(messages);
    const reply = response.data.choices[0].message.content.trim();
    res.json({ reply });
  } catch (err) {
    console.error("Groq mock error:", err.response?.data || err.message);
    res.status(500).json({ message: "Failed to generate mock question" });
  }
};
