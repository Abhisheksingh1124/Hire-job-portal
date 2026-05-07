const QuizResult = require("../models/QuizResult");
const User = require("../models/User");

// Job pool mapped by category/language strengths
const JOB_POOL = [
  { title: "Frontend Developer",     company: "Google",     category: "Frontend",  languages: ["React", "JavaScript", "TypeScript"],  missing: ["Next.js", "GraphQL"]       },
  { title: "React Engineer",         company: "Meta",       category: "Frontend",  languages: ["React", "JavaScript"],                missing: ["Redux", "Testing"]          },
  { title: "Full Stack Developer",   company: "Flipkart",   category: "Backend",   languages: ["Node.js", "React", "MongoDB"],        missing: ["Docker", "AWS"]             },
  { title: "Backend Engineer",       company: "Amazon",     category: "Backend",   languages: ["Node.js", "JavaScript", "C++"],       missing: ["Microservices", "Kafka"]    },
  { title: "Data Structures Lead",   company: "Microsoft",  category: "DSA",       languages: ["Java", "C++", "Python"],              missing: ["System Design"]             },
  { title: "Python Developer",       company: "Netflix",    category: "Backend",   languages: ["Python", "MongoDB"],                  missing: ["FastAPI", "Redis"]          },
  { title: "Database Engineer",      company: "Oracle",     category: "Database",  languages: ["MongoDB", "JavaScript"],              missing: ["PostgreSQL", "Redis"]       },
  { title: "JavaScript Engineer",    company: "Razorpay",   category: "Frontend",  languages: ["JavaScript", "React"],                missing: ["TypeScript", "Webpack"]     },
  { title: "Software Engineer",      company: "Infosys",    category: "DSA",       languages: ["Java", "C", "C++"],                   missing: ["System Design", "LLD"]      },
  { title: "UI/UX Engineer",         company: "Swiggy",     category: "Frontend",  languages: ["React", "JavaScript", "C"],           missing: ["Figma", "CSS Animations"]   },
];

const BADGES = [
  { id: "react_master",      label: "React Master",       emoji: "⚛️",  condition: (r) => r.some((x) => x.language === "React"      && x.percentage >= 80) },
  { id: "js_pro",            label: "JavaScript Pro",     emoji: "🟨",  condition: (r) => r.some((x) => x.language === "JavaScript" && x.percentage >= 80) },
  { id: "interview_warrior", label: "Interview Warrior",  emoji: "⚔️",  condition: (r) => r.length >= 5                                                     },
  { id: "consistency",       label: "Consistency Streak", emoji: "🔥",  condition: (r) => r.length >= 3                                                     },
  { id: "top_performer",     label: "Top Performer",      emoji: "🏆",  condition: (r) => r.some((x) => x.percentage >= 90)                                 },
  { id: "dsa_champion",      label: "DSA Champion",       emoji: "🧠",  condition: (r) => r.some((x) => x.category === "DSA"        && x.percentage >= 75) },
  { id: "first_quiz",        label: "First Step",         emoji: "🚀",  condition: (r) => r.length >= 1                                                     },
];

exports.getProgress = async (req, res) => {
  try {
    const results = await QuizResult.find({ userId: req.user._id }).sort({ createdAt: 1 });

    if (!results.length) {
      return res.json({
        quizzesCompleted: 0, averageScore: 0, strongest: "N/A", weakest: "N/A",
        totalHours: 0, streak: 0, history: [], skillScores: [], radarData: [], achievements: [],
      });
    }

    const averageScore = Math.round(results.reduce((s, r) => s + r.percentage, 0) / results.length);

    // Per-category averages
    const catMap = {};
    results.forEach((r) => {
      if (!catMap[r.category]) catMap[r.category] = [];
      catMap[r.category].push(r.percentage);
    });
    const categoryAvg = Object.entries(catMap).map(([cat, scores]) => ({
      cat, avg: Math.round(scores.reduce((a, b) => a + b, 0) / scores.length),
    })).sort((a, b) => b.avg - a.avg);

    // Per-language averages for skill score cards
    const langMap = {};
    results.forEach((r) => {
      if (!langMap[r.language]) langMap[r.language] = [];
      langMap[r.language].push(r.percentage);
    });
    const skillScores = Object.entries(langMap).map(([lang, scores]) => ({
      name: lang,
      score: Math.round(scores.reduce((a, b) => a + b, 0) / scores.length),
    }));

    // Radar chart — map categories to radar axes
    const radarAxes = ["Frontend", "Backend", "DSA", "Database", "HR", "Aptitude"];
    const radarData = radarAxes.map((axis) => ({
      subject: axis,
      score: catMap[axis] ? Math.round(catMap[axis].reduce((a, b) => a + b, 0) / catMap[axis].length) : 0,
    }));

    // Score trend over time (last 10)
    const history = results.slice(-10).map((r) => ({
      date: new Date(r.createdAt).toLocaleDateString("en-IN", { month: "short", day: "numeric" }),
      score: r.percentage,
      category: r.category,
      language: r.language,
    }));

    // Streak — consecutive days with at least one quiz
    const days = [...new Set(results.map((r) => new Date(r.createdAt).toDateString()))];
    let streak = 1;
    for (let i = days.length - 1; i > 0; i--) {
      const diff = (new Date(days[i]) - new Date(days[i - 1])) / 86400000;
      if (diff <= 1) streak++; else break;
    }

    // Achievements
    const achievements = BADGES.filter((b) => b.condition(results)).map((b) => ({
      id: b.id, label: b.label, emoji: b.emoji,
    }));

    res.json({
      quizzesCompleted: results.length,
      averageScore,
      strongest: categoryAvg[0]?.cat || "N/A",
      weakest: categoryAvg[categoryAvg.length - 1]?.cat || "N/A",
      totalHours: Math.round(results.length * 0.25 * 10) / 10,
      streak,
      history,
      skillScores,
      radarData,
      achievements,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getJobRecommendations = async (req, res) => {
  try {
    const results = await QuizResult.find({ userId: req.user._id });
    const user = await User.findById(req.user._id);

    if (!results.length) {
      return res.json({ jobs: JOB_POOL.slice(0, 3).map((j) => ({ ...j, match: 50 })) });
    }

    // Build strength map
    const langMap = {};
    const catMap = {};
    results.forEach((r) => {
      if (!langMap[r.language]) langMap[r.language] = [];
      langMap[r.language].push(r.percentage);
      if (!catMap[r.category]) catMap[r.category] = [];
      catMap[r.category].push(r.percentage);
    });

    const langAvg = Object.fromEntries(
      Object.entries(langMap).map(([k, v]) => [k, Math.round(v.reduce((a, b) => a + b, 0) / v.length)])
    );
    const catAvg = Object.fromEntries(
      Object.entries(catMap).map(([k, v]) => [k, Math.round(v.reduce((a, b) => a + b, 0) / v.length)])
    );

    const userSkills = user?.skills || [];

    const scored = JOB_POOL.map((job) => {
      let score = 0, total = 0;
      job.languages.forEach((lang) => {
        total += 100;
        score += langAvg[lang] || (userSkills.includes(lang) ? 60 : 0);
      });
      const catScore = catAvg[job.category] || 0;
      const match = Math.min(99, Math.round((score / Math.max(total, 1)) * 0.7 + catScore * 0.3));
      return { ...job, match: Math.max(match, 30) };
    });

    scored.sort((a, b) => b.match - a.match);
    res.json({ jobs: scored.slice(0, 6) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAchievements = async (req, res) => {
  try {
    const results = await QuizResult.find({ userId: req.user._id });
    const unlocked = BADGES.filter((b) => b.condition(results)).map((b) => ({ id: b.id, label: b.label, emoji: b.emoji, unlocked: true }));
    const locked   = BADGES.filter((b) => !b.condition(results)).map((b) => ({ id: b.id, label: b.label, emoji: b.emoji, unlocked: false }));
    res.json({ achievements: [...unlocked, ...locked] });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { skills, education, experience } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { skills, education, experience },
      { new: true }
    ).select("-password");
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
