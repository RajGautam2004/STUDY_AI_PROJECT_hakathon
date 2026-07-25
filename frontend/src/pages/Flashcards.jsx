import React, { useEffect, useState } from "react";
import api from "../api.js";
import Mascot from "../components/Mascot.jsx";
import { SparkleIcon, CardsIcon, PointUpIcon } from "../components/Icons.jsx";

export default function Flashcards() {
  const [tab, setTab] = useState("list");
  const [materials, setMaterials] = useState([]);
  const [flashcards, setFlashcards] = useState([]);
  const [currentCards, setCurrentCards] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedMaterialId, setSelectedMaterialId] = useState("");
  const [topic, setTopic] = useState("");
  const [numCards, setNumCards] = useState(12);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [matRes, cardRes] = await Promise.all([api.get("/materials"), api.get("/flashcards")]);
      setMaterials(matRes.data);
      setFlashcards(cardRes.data);
    } catch (e) {
      console.error(e);
    }
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post("/flashcards/generate", {
        materialId: selectedMaterialId || undefined,
        topic: topic || undefined,
        numCards
      });
      setCurrentCards(data.cards);
      setCurrentIndex(0);
      setFlipped(false);
      setTab("study");
    } catch (e) {
      alert(e.response?.data?.error || "Failed to generate flashcards");
    } finally {
      setLoading(false);
    }
  };

  const handleViewSet = async (id) => {
    try {
      const { data } = await api.get(`/flashcards/${id}`);
      setCurrentCards(data.cards);
      setCurrentIndex(0);
      setFlipped(false);
      setTab("study");
    } catch (e) {
      alert("Failed to load flashcards");
    }
  };

  if (tab === "study" && currentCards) {
    const card = currentCards[currentIndex];
    const progress = Math.round(((currentIndex + 1) / currentCards.length) * 100);

    return (
      <div className="max-w-2xl mx-auto px-4 py-8 h-[90vh] flex flex-col">
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <p className="text-steel text-sm font-semibold">
              Card {currentIndex + 1} of {currentCards.length}
            </p>
            <button onClick={() => setTab("list")} className="btn-ghost text-sm">
              Exit
            </button>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center cursor-pointer perspective" onClick={() => setFlipped(!flipped)}>
          <div
            className={`card-solid p-8 md:p-12 min-h-[300px] w-full flex items-center justify-center text-center transition-all duration-500 ${
              flipped ? "bg-gradient-to-br from-sky/15 to-teal/10" : ""
            }`}
            style={{ transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)", transformStyle: "preserve-3d" }}
          >
            <div style={{ transform: flipped ? "rotateY(180deg)" : "none" }}>
              <p className="text-xs text-steel uppercase tracking-wider font-bold mb-3">
                {flipped ? "Answer" : "Question"}
              </p>
              <h2 className="text-2xl md:text-3xl font-display font-bold text-navy leading-relaxed">
                {flipped ? card.back : card.front}
              </h2>
              <p className="text-xs text-steel mt-6 inline-flex items-center gap-1"><PointUpIcon size={13} /> Click to flip</p>
            </div>
          </div>
        </div>

        <div className="flex gap-3 justify-between mt-4">
          <button
            onClick={() => { setCurrentIndex(Math.max(0, currentIndex - 1)); setFlipped(false); }}
            disabled={currentIndex === 0}
            className="btn-secondary"
          >
            ← Previous
          </button>
          <button
            onClick={() => { setCurrentIndex(Math.min(currentCards.length - 1, currentIndex + 1)); setFlipped(false); }}
            disabled={currentIndex === currentCards.length - 1}
            className="btn-secondary"
          >
            Next →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-6">
        <Mascot size={70} speak={false} mood="idle" />
        <h1 className="font-display text-3xl font-bold text-navy">Flashcards</h1>
      </div>

      <div className="flex gap-2 mb-6 bg-white/60 border border-white rounded-full p-1.5 w-fit shadow-inner">
        <button onClick={() => setTab("generate")} className={`tab-btn ${tab === "generate" ? "tab-btn-active" : "tab-btn-inactive"}`}>
          <SparkleIcon size={16} /> Generate
        </button>
        <button onClick={() => setTab("list")} className={`tab-btn ${tab === "list" ? "tab-btn-active" : "tab-btn-inactive"}`}>
          <CardsIcon size={16} /> My Sets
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
              placeholder="e.g. Kubernetes Concepts"
            />
          </div>
          <div>
            <label className="label">Number of cards</label>
            <input
              className="input"
              type="number"
              min={4}
              max={50}
              value={numCards}
              onChange={(e) => setNumCards(parseInt(e.target.value))}
            />
          </div>
          <button className="btn-primary w-full" disabled={loading}>
            {loading ? "Generating..." : <span className="inline-flex items-center gap-1.5">Create Flashcards <CardsIcon size={16} /></span>}
          </button>
        </form>
      )}

      {tab === "list" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {flashcards.length === 0 ? (
            <div className="card-solid p-10 text-center col-span-full">
              <div className="icon-chip mx-auto mb-3" style={{ width: 56, height: 56 }}>
                <CardsIcon size={26} />
              </div>
              <p className="text-steel">No flashcard sets yet.</p>
            </div>
          ) : (
            flashcards.map((set) => (
              <div key={set.id} onClick={() => handleViewSet(set.id)} className="card-solid p-6 cursor-pointer card-hover">
                <h3 className="font-display font-bold text-navy">{set.topic}</h3>
                <p className="text-xs text-steel mt-2 font-semibold">
                  {new Date(set.createdAt).toLocaleDateString()}
                </p>
                <button className="btn-ghost text-sm mt-3">Study →</button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
