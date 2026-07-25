import React, { useEffect, useState } from "react";
import api from "../api.js";
import Mascot from "../components/Mascot.jsx";
import { TrophyIcon } from "../components/Icons.jsx";

export default function Certificates() {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCerts();
  }, []);

  const fetchCerts = async () => {
    try {
      const { data } = await api.get("/certificate");
      setCertificates(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Mascot size={100} mood="thinking" message="Loading your achievements..." />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-6">
        <Mascot size={70} speak={false} mood={certificates.length ? "celebrate" : "idle"} />
        <h1 className="font-display text-3xl font-bold text-navy">Your Certificates</h1>
      </div>

      {certificates.length === 0 ? (
        <div className="card-solid p-12 text-center">
          <div className="icon-chip mx-auto mb-4" style={{ width: 64, height: 64 }}>
            <TrophyIcon size={30} />
          </div>
          <h2 className="font-display font-bold text-navy mb-2">No certificates yet</h2>
          <p className="text-steel mb-4">
            Score 50% or higher on a quiz to earn a certificate.
          </p>
          <a href="/quiz" className="btn-primary">
            Take a quiz →
          </a>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certificates.map((cert, i) => (
            <div key={cert.id} className="card-solid p-6 bg-gradient-to-br from-sky/10 to-blush/30 card-hover animate-popIn" style={{ animationDelay: `${i * 0.06}s` }}>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-display font-bold text-navy">{cert.topic}</h3>
                  <p className="text-xs text-steel mt-1 font-semibold">
                    {new Date(cert.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <span className="icon-chip" style={{ width: 40, height: 40 }}>
                  <TrophyIcon size={18} />
                </span>
              </div>
              <div className="bg-mist/30 border border-mist rounded-2xl p-3 mb-4 text-center shadow-inner">
                <p className="text-2xl font-display font-extrabold text-deep">
                  {Math.round((cert.score / cert.total) * 100)}%
                </p>
                <p className="text-xs text-steel font-semibold">
                  {cert.score} / {cert.total} correct
                </p>
              </div>
              <a href={cert.filePath} className="btn-primary w-full text-center text-sm">
                Download PDF
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
