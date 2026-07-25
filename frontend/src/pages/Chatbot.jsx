import React, { useEffect, useState, useRef } from "react";
import api from "../api.js";
import Mascot from "../components/Mascot.jsx";
import { ChatIcon } from "../components/Icons.jsx";

export default function Chatbot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [materials, setMaterials] = useState([]);
  const [selectedMaterials, setSelectedMaterials] = useState([]);
  const messagesEnd = useRef(null);

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    messagesEnd.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const fetchData = async () => {
    try {
      const { data } = await api.get("/materials");
      setMaterials(data);
      const { data: chatData } = await api.get("/chat/history");
      setMessages(chatData);
    } catch (e) {
      console.error(e);
    }
  };

  const handleAsk = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const question = input;
    setInput("");
    setMessages((m) => [...m, { role: "user", content: question }]);

    setLoading(true);
    try {
      const { data } = await api.post("/chat/ask", {
        question,
        materialIds: selectedMaterials.length > 0 ? selectedMaterials : undefined
      });
      setMessages((m) => [...m, { role: "assistant", content: data.answer, citations: data.citations }]);
    } catch (e) {
      alert(e.response?.data?.error || "Failed to get answer");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 h-[90vh] flex flex-col">
      <div className="flex items-center gap-3 mb-4">
        <Mascot size={56} speak={false} mood={loading ? "thinking" : "idle"} />
        <div>
          <h1 className="font-display text-2xl font-bold text-navy">Ask AI</h1>
          <p className="text-steel text-sm">Ask questions about your study materials — I'll cite the sources.</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto mb-4 space-y-4 pr-2">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full text-center">
            <div className="card-solid p-8 max-w-sm">
              <div className="icon-chip mx-auto mb-3" style={{ width: 56, height: 56 }}>
                <ChatIcon size={26} />
              </div>
              <p className="text-navy font-display font-bold">Start by asking a question about your materials.</p>
              <p className="text-sm text-steel mt-2">Upload PDFs or fetch online resources first.</p>
            </div>
          </div>
        ) : (
          messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"} animate-popIn`}>
              <div
                className={`max-w-xs md:max-w-md lg:max-w-lg rounded-3xl p-4 ${
                  m.role === "user"
                    ? "bg-gradient-to-br from-sky to-teal text-white shadow-popSm"
                    : "card-solid text-navy"
                }`}
              >
                <p className="text-sm leading-relaxed">{m.content}</p>
                {m.citations && m.citations.length > 0 && (
                  <div className="mt-2 pt-2 border-t border-white/30 text-xs opacity-90">
                    <p className="font-bold mb-1">Sources:</p>
                    {m.citations.map((c, idx) => (
                      <p key={idx}>{c.label} {c.title}</p>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))
        )}
        <div ref={messagesEnd} />
      </div>

      {materials.length > 0 && (
        <div className="mb-3 pb-3 border-b border-mist">
          <p className="text-xs text-steel font-bold mb-2">Filter by material (optional):</p>
          <div className="flex flex-wrap gap-2">
            {materials.map((m) => (
              <label
                key={m.id}
                className={`flex items-center gap-1.5 cursor-pointer px-3 py-1.5 rounded-full text-xs font-semibold transition ${
                  selectedMaterials.includes(m.id) ? "bg-sky/20 text-deep" : "bg-white/60 text-steel"
                }`}
              >
                <input
                  type="checkbox"
                  checked={selectedMaterials.includes(m.id)}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setSelectedMaterials([...selectedMaterials, m.id]);
                    } else {
                      setSelectedMaterials(selectedMaterials.filter((id) => id !== m.id));
                    }
                  }}
                  className="w-3.5 h-3.5 cursor-pointer accent-sky"
                />
                {m.title}
              </label>
            ))}
          </div>
        </div>
      )}

      <form onSubmit={handleAsk} className="flex gap-2">
        <input
          className="input flex-1"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask anything about your materials..."
          disabled={loading}
        />
        <button className="btn-primary !px-5" disabled={loading || !input.trim()}>
          {loading ? "..." : "Send"}
        </button>
      </form>
    </div>
  );
}
