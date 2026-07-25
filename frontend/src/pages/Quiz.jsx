import React, { useEffect, useState } from "react";
import api from "../api.js";
import Mascot from "../components/Mascot.jsx";
import { CheckIcon, SparkleIcon, ChartIcon, QuizIcon, TrophyIcon } from "../components/Icons.jsx";

export default function Quiz() {
  const [tab, setTab] = useState("list");
  const [materials, setMaterials] = useState([]);
  const [attempts, setAttempts] = useState([]);
  const [currentQuiz, setCurrentQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [numQuestions, setNumQuestions] = useState(8);
  const [difficulty, setDifficulty] = useState("medium");
  const [selectedMaterialId, setSelectedMaterialId] = useState("");
  const [topic, setTopic] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [matRes, attRes] = await Promise.all([
        api.get("/materials"),
        api.get("/quiz/attempts")
      ]);
      setMaterials(matRes.data);
      setAttempts(attRes.data);
    } catch (e) {
      console.error(e);
    }
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post("/quiz/generate", {
        materialId: selectedMaterialId || undefined,
        topic: topic || undefined,
        numQuestions,
        difficulty
      });
      setCurrentQuiz(data);
      setTab("take");
      setAnswers({});
    } catch (e) {
      alert(e.response?.data?.error || "Failed to generate quiz");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const { data } = await api.post(`/quiz/${currentQuiz.id}/submit`, { answers });
      setResult(data);
      setTab("results");
    } catch (e) {
      alert("Failed to submit quiz");
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateCert = async () => {
    if (!result.passed) {
      alert("You need to score 50% or higher to get a certificate.");
      return;
    }
    setLoading(true);
    try {
      const { data } = await api.post(`/certificate/generate/${result.attemptId}`);
      alert("Certificate generated!");
      window.open(data.downloadUrl);
    } catch (e) {
      alert(e.response?.data?.error || "Failed to generate certificate");
    } finally {
      setLoading(false);
    }
  };

  if (tab === "take" && currentQuiz) {
    const answered = Object.keys(answers).length;
    const progress = Math.round((answered / currentQuiz.questions.length) * 100);
    return (
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-3">
          <Mascot size={54} speak={false} mood="thinking" />
          <h1 className="font-display text-2xl font-bold text-navy">{currentQuiz.topic}</h1>
        </div>
        <div className="progress-track mb-6">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <div className="space-y-6">
          {currentQuiz.questions.map((q) => (
            <div key={q.id} className="card-solid p-6">
              <h3 className="font-display font-bold text-navy mb-4">
                {q.id}. {q.question}
              </h3>
              <div className="space-y-2">
                {q.options.map((opt, i) => (
                  <label
                    key={i}
                    className={`flex items-center gap-3 cursor-pointer p-3 rounded-2xl transition border-2 ${
                      answers[q.id] === i ? "border-sky bg-sky/10" : "border-transparent bg-cloud hover:bg-mist/30"
                    }`}
                  >
                    <input
                      type="radio"
                      name={`q${q.id}`}
                      checked={answers[q.id] === i}
                      onChange={() => setAnswers({ ...answers, [q.id]: i })}
                      className="w-4 h-4 accent-sky"
                    />
                    <span className="text-navy font-medium">{opt}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
        <button
          onClick={handleSubmit}
          disabled={loading || Object.keys(answers).length < currentQuiz.questions.length}
          className="btn-primary w-full mt-6"
        >
          {loading ? "Submitting..." : <span className="inline-flex items-center gap-1.5">Submit Quiz <CheckIcon size={16} /></span>}
        </button>
      </div>
    );
  }

  if (tab === "results" && result) {
    const passed = result.percentage >= 50;
    return (
      <div className="max-w-2xl mx-auto px-4 py-10 text-center">
        <Mascot size={140} mood={passed ? "celebrate" : "sleepy"} speak={false} />
        <h1 className="font-display text-3xl font-bold text-navy mt-4 mb-4">Quiz Results</h1>
        <div className={`text-6xl font-display font-extrabold mb-2 ${passed ? "text-teal" : "text-bad"}`}>
          {result.percentage}%
        </div>
        <p className="text-xl text-steel mb-6 font-semibold">
          {result.score} out of {result.total} correct
        </p>

        {result.passed && (
          <button onClick={handleGenerateCert} disabled={loading} className="btn-primary mb-6">
            {loading ? "Generating..." : <span className="inline-flex items-center gap-1.5"><TrophyIcon size={16} /> Get Certificate</span>}
          </button>
        )}

        {result.weakTopics && result.weakTopics.length > 0 && (
          <div className="card-solid p-6 mb-6 text-left">
            <h3 className="font-display font-bold text-navy mb-3">Topics to review:</h3>
            <ul className="space-y-1.5">
              {result.weakTopics.map((t, i) => (
                <li key={i} className="text-steel text-sm flex items-center gap-2">
                  <span className="text-bad">●</span> {t}
                </li>
              ))}
            </ul>
          </div>
        )}

        <button
          onClick={() => {
            setTab("list");
            setCurrentQuiz(null);
            setResult(null);
            fetchData();
          }}
          className="btn-secondary"
        >
          Back to quizzes
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-6">
        <Mascot size={70} speak={false} mood="idle" />
        <h1 className="font-display text-3xl font-bold text-navy">Quizzes</h1>
      </div>

      <div className="flex gap-2 mb-6 bg-white/60 border border-white rounded-full p-1.5 w-fit shadow-inner">
        <button onClick={() => setTab("generate")} className={`tab-btn ${tab === "generate" ? "tab-btn-active" : "tab-btn-inactive"}`}>
          <SparkleIcon size={16} /> Generate
        </button>
        <button onClick={() => setTab("list")} className={`tab-btn ${tab === "list" ? "tab-btn-active" : "tab-btn-inactive"}`}>
          <ChartIcon size={16} /> History
        </button>
      </div>

      {tab === "generate" && (
        <form onSubmit={handleGenerate} className="card-solid p-6 mb-8 space-y-4 animate-popIn">
          <div>
            <label className="label">Material (optional)</label>
            <select className="input" value={selectedMaterialId} onChange={(e) => setSelectedMaterialId(e.target.value)}>
              <option value="">Any material</option>
              {materials.map((m) => (
                <option key={m.id} value={m.id}>{m.title}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Or enter a topic</label>
            <input
              className="input"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. Machine Learning Basics"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Number of questions</label>
              <input
                className="input"
                type="number"
                min={4}
                max={20}
                value={numQuestions}
                onChange={(e) => setNumQuestions(parseInt(e.target.value))}
              />
            </div>
            <div>
              <label className="label">Difficulty</label>
              <select className="input" value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
                <option>easy</option>
                <option>medium</option>
                <option>hard</option>
              </select>
            </div>
          </div>
          <button className="btn-primary w-full" disabled={loading}>
            {loading ? "Generating..." : <span className="inline-flex items-center gap-1.5">Generate Quiz <SparkleIcon size={16} /></span>}
          </button>
        </form>
      )}

      {tab === "list" && (
        <div className="space-y-2">
          {attempts.length === 0 ? (
            <div className="card-solid p-10 text-center">
              <div className="icon-chip mx-auto mb-3" style={{ width: 56, height: 56 }}>
                <QuizIcon size={26} />
              </div>
              <p className="text-steel">No quiz attempts yet.</p>
            </div>
          ) : (
            attempts.map((a) => {
              const pct = Math.round((a.score / a.total) * 100);
              return (
                <div key={a.id} className="card-solid p-4 flex justify-between items-center card-hover">
                  <div className="flex items-center gap-3">
                    <span className={`w-11 h-11 rounded-full flex items-center justify-center font-display font-bold text-white shrink-0 ${pct >= 50 ? "bg-gradient-to-br from-sky to-teal" : "bg-gradient-to-br from-bad to-red-400"}`}>
                      {pct}%
                    </span>
                    <p className="text-xs text-steel font-semibold">{new Date(a.createdAt).toLocaleDateString()}</p>
                  </div>
                  <span className="text-sm text-navy font-bold">{a.score}/{a.total}</span>
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
