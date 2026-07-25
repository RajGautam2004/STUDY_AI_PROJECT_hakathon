import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api.js";
import Mascot from "../components/Mascot.jsx";
import { MapIcon, CloseIcon, CheckIcon } from "../components/Icons.jsx";

export default function Onboarding() {
  const [examName, setExamName] = useState("");
  const [goal, setGoal] = useState("");
  const [deadline, setDeadline] = useState("");
  const [todos, setTodos] = useState([""]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const updateTodo = (i, val) => {
    const copy = [...todos];
    copy[i] = val;
    setTodos(copy);
  };

  const addTodo = () => setTodos([...todos, ""]);
  const removeTodo = (i) => setTodos(todos.filter((_, idx) => idx !== i));

  // lightweight progress indicator based on how much of the form is filled
  const stepsDone = [examName, goal, deadline].filter(Boolean).length;

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const cleanTodos = todos.map((t) => t.trim()).filter(Boolean);
      const { data: goalData } = await api.post("/goals", {
        examName,
        goal,
        deadline,
        todos: cleanTodos
      });

      // Immediately kick off the AI study plan generation
      await api.post("/studyplan/generate", {
        examName,
        goal,
        deadline,
        todos: cleanTodos,
        goalId: goalData.id
      });

      navigate("/plan");
    } catch (err) {
      alert(err.response?.data?.error || "Something went wrong generating your plan.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-10 relative">
      {/* dreamy ambient blobs behind everything */}
      <div className="orb orb-blush w-72 h-72 -top-10 -left-16 opacity-70" />
      <div className="orb w-72 h-72 top-40 -right-20 opacity-50" />

      <div className="relative flex justify-center mb-6">
        <Mascot
          size={130}
          mood={loading ? "thinking" : "curious"}
          message={loading ? "Building your roadmap..." : "Tell me your goal — I'll build your study roadmap!"}
        />
      </div>

      {/* step tracker */}
      <div className="relative flex items-center justify-center gap-2 mb-6">
        {["Exam", "Goal", "Deadline"].map((label, i) => (
          <div key={label} className="flex items-center gap-2">
            <div
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                i < stepsDone ? "badge-pop" : "badge text-steel"
              }`}
            >
              {i < stepsDone ? <CheckIcon size={13} /> : <span>{i + 1}</span>}
              {label}
            </div>
            {i < 2 && <span className="w-4 h-0.5 rounded bg-mist" />}
          </div>
        ))}
      </div>

      <div className="relative card-solid p-8 glow-ring animate-popIn">
        <h1 className="font-display text-2xl font-bold text-navy mb-1">What are you preparing for?</h1>
        <p className="text-sm text-steel mb-6">
          This helps me build a personalised, deadline-based study plan for you.
        </p>

        <form onSubmit={submit} className="space-y-5">
          <div>
            <label className="label">Exam / Certification you're preparing for</label>
            <input
              className="input"
              required
              value={examName}
              onChange={(e) => setExamName(e.target.value)}
              placeholder="e.g. GATE CS, UPSC Prelims, AWS Solutions Architect"
            />
          </div>

          <div>
            <label className="label">Your goal</label>
            <textarea
              className="input min-h-[90px]"
              required
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="e.g. Score in the top 5%, clear the cutoff, get certified before joining a new job..."
            />
          </div>

          <div>
            <label className="label">Target deadline</label>
            <input
              className="input"
              type="date"
              required
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
            />
          </div>

          <div>
            <label className="label">Your to-do list</label>
            <div className="space-y-2">
              {todos.map((t, i) => (
                <div key={i} className="flex gap-2">
                  <input
                    className="input"
                    value={t}
                    onChange={(e) => updateTodo(i, e.target.value)}
                    placeholder={`Task ${i + 1}`}
                  />
                  {todos.length > 1 && (
                    <button type="button" onClick={() => removeTodo(i)} className="icon-btn text-bad shrink-0">
                      <CloseIcon size={16} />
                    </button>
                  )}
                </div>
              ))}
            </div>
            <button type="button" onClick={addTodo} className="btn-ghost text-sm mt-2">
              + Add another task
            </button>
          </div>

          <button className="btn-primary w-full" disabled={loading}>
            {loading ? (
              "Building your study plan..."
            ) : (
              <>
                Generate my study plan <MapIcon size={18} />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
