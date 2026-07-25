import React, { useState } from "react";
import api from "../api.js";
import Mascot from "../components/Mascot.jsx";
import { VideoIcon } from "../components/Icons.jsx";

export default function Videos() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [topic, setTopic] = useState("");
  const [useWeak, setUseWeak] = useState(false);

  const handleRecommend = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post("/videos/recommend", {
        topic: topic || undefined,
        useWeakTopics: useWeak
      });
      setResults(data.results);
      setTopic("");
    } catch (e) {
      alert(e.response?.data?.error || "Failed to get recommendations");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-6">
        <Mascot size={70} speak={false} mood={loading ? "thinking" : "idle"} />
        <h1 className="font-display text-3xl font-bold text-navy">Video Learning</h1>
      </div>

      <form onSubmit={handleRecommend} className="card-solid p-6 mb-8 space-y-4">
        <div>
          <label className="label">Topic or weak area</label>
          <input
            className="input"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g. React Hooks"
          />
        </div>
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" checked={useWeak} onChange={(e) => setUseWeak(e.target.checked)} className="w-4 h-4 accent-sky" />
          <span className="text-steel text-sm font-semibold">Recommend based on my weak quiz areas</span>
        </label>
        <button className="btn-primary w-full" disabled={loading || (!topic && !useWeak)}>
          {loading ? "Finding videos..." : <span className="inline-flex items-center gap-1.5">Recommend videos <VideoIcon size={16} /></span>}
        </button>
      </form>

      <div className="space-y-6">
        {results.map((group, i) => (
          <div key={i} className="animate-popIn" style={{ animationDelay: `${i * 0.06}s` }}>
            <h2 className="font-display text-lg font-bold text-deep mb-3">{group.topic}</h2>
            {group.videos && group.videos.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {group.videos.map((v, j) => (
                  <a key={j} href={v.url} target="_blank" rel="noopener noreferrer" className="card-solid p-4 card-hover">
                    {v.thumbnail && (
                      <img src={v.thumbnail} alt={v.title} className="w-full h-32 object-cover rounded-2xl mb-3" />
                    )}
                    <h3 className="font-display font-bold text-navy text-sm line-clamp-2">{v.title}</h3>
                    <p className="text-xs text-steel mt-1">{v.channel}</p>
                    <p className="text-deep text-xs font-bold mt-2">Watch →</p>
                  </a>
                ))}
              </div>
            ) : (
              <a href={group.searchUrl} target="_blank" rel="noopener noreferrer" className="card-solid p-4 text-center block card-hover">
                <p className="text-steel text-sm mb-2">No AI results found. Search YouTube:</p>
                <p className="text-deep font-display font-bold">{group.topic}</p>
              </a>
            )}
          </div>
        ))}
      </div>

      {results.length === 0 && !loading && (
        <div className="text-center text-steel py-12">
          <p>Enter a topic or enable weak area recommendations to get started.</p>
        </div>
      )}
    </div>
  );
}
