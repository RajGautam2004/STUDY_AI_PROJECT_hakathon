import React, { useEffect, useState } from "react";
import api from "../api.js";
import Mascot from "../components/Mascot.jsx";
import { UploadIcon, GlobeIcon, FolderIcon, SparkleIcon, RobotIcon } from "../components/Icons.jsx";

export default function Materials() {
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState("");
  const [tab, setTab] = useState("upload");
  const [topic, setTopic] = useState("");

  useEffect(() => {
    fetchMaterials();
  }, []);

  const fetchMaterials = async () => {
    try {
      const { data } = await api.get("/materials");
      setMaterials(data);
    } catch (e) {
      console.error(e);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;
    setLoading(true);
    try {
      const form = new FormData();
      form.append("file", file);
      form.append("title", title || file.name);
      await api.post("/materials/upload", form);
      setFile(null);
      setTitle("");
      await fetchMaterials();
    } catch (e) {
      alert(e.response?.data?.error || "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  const handleFetchOnline = async (e) => {
    e.preventDefault();
    if (!topic) return;
    setLoading(true);
    try {
      await api.post("/materials/fetch-online", { topic });
      setTopic("");
      await fetchMaterials();
    } catch (e) {
      alert(e.response?.data?.error || "Failed to fetch resources");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this material?")) return;
    try {
      await api.delete(`/materials/${id}`);
      await fetchMaterials();
    } catch (e) {
      alert("Delete failed");
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-6">
        <Mascot size={70} speak={false} mood={loading ? "thinking" : "idle"} />
        <div>
          <h1 className="font-display text-3xl font-bold text-navy">Study Hub</h1>
          <p className="text-steel text-sm">Feed me PDFs or topics — I'll turn them into knowledge.</p>
        </div>
      </div>

      <div className="flex gap-2 mb-6 bg-white/60 border border-white rounded-full p-1.5 w-fit shadow-inner">
        <button onClick={() => setTab("upload")} className={`tab-btn ${tab === "upload" ? "tab-btn-active" : "tab-btn-inactive"}`}>
          <UploadIcon size={16} /> Upload File
        </button>
        <button onClick={() => setTab("online")} className={`tab-btn ${tab === "online" ? "tab-btn-active" : "tab-btn-inactive"}`}>
          <GlobeIcon size={16} /> Online Resources
        </button>
      </div>

      {tab === "upload" && (
        <form onSubmit={handleUpload} className="card-solid p-6 mb-8 animate-popIn">
          <div>
            <label className="label">PDF or Text File</label>
            <label className="flex flex-col items-center justify-center gap-2 w-full px-4 py-8 bg-cloud border-2 border-dashed border-sky/50 rounded-2xl cursor-pointer hover:border-sky transition text-center">
              <FolderIcon size={30} className="text-sky" />
              <span className="text-sm text-steel font-semibold">
                {file ? file.name : "Click to choose a PDF or text file"}
              </span>
              <input
                type="file"
                accept=".pdf,.txt,.doc,.docx"
                onChange={(e) => setFile(e.target.files[0])}
                className="hidden"
              />
            </label>
          </div>
          <div className="mt-4">
            <label className="label">Title (optional)</label>
            <input
              className="input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Chapter 5 Notes"
            />
          </div>
          <button className="btn-primary w-full mt-4" disabled={loading || !file}>
            {loading ? "Uploading..." : <span className="inline-flex items-center gap-1.5">Upload <UploadIcon size={16} /></span>}
          </button>
        </form>
      )}

      {tab === "online" && (
        <form onSubmit={handleFetchOnline} className="card-solid p-6 mb-8 animate-popIn">
          <div>
            <label className="label">Topic</label>
            <input
              className="input"
              required
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. Data Structures, Thermodynamics"
            />
          </div>
          <button className="btn-primary w-full mt-4" disabled={loading || !topic}>
            {loading ? "Fetching resources..." : <span className="inline-flex items-center gap-1.5">Fetch AI resources <SparkleIcon size={16} /></span>}
          </button>
        </form>
      )}

      <div>
        <h2 className="font-display font-bold text-navy mb-3">Your Materials ({materials.length})</h2>
        <div className="space-y-2">
          {materials.length === 0 ? (
            <div className="card-solid p-10 text-center">
              <div className="icon-chip mx-auto mb-3" style={{ width: 56, height: 56 }}>
                <FolderIcon size={26} />
              </div>
              <p className="text-steel">No materials yet. Upload or fetch some!</p>
            </div>
          ) : (
            materials.map((m) => (
              <div key={m.id} className="card-solid p-4 flex justify-between items-center card-hover">
                <div>
                  <h3 className="font-display font-bold text-navy">{m.title}</h3>
                  <p className="text-xs text-steel mt-1 font-semibold">
                    <span className="inline-flex items-center gap-1">
                      {m.source === "upload" ? <UploadIcon size={12} /> : m.source === "ai-fetch" ? <RobotIcon size={12} /> : <FolderIcon size={12} />}
                      {m.source === "upload" ? "Uploaded" : m.source === "ai-fetch" ? "AI fetched" : "Text"}
                    </span> •{" "}
                    {new Date(m.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <button onClick={() => handleDelete(m.id)} className="btn-danger !px-3 !py-1.5 text-xs">
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
