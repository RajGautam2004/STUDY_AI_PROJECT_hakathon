import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";
import Mascot from "../components/Mascot.jsx";
import { MapIcon, BookIcon, ChatIcon, QuizIcon, CardsIcon, VideoIcon, TrophyIcon, WaveIcon } from "../components/Icons.jsx";

const DASHBOARD_CARDS = [
  { Icon: MapIcon, title: "Study Plan", desc: "View your personalized roadmap", to: "/plan", color: "from-sky/15 to-mist/50" },
  { Icon: BookIcon, title: "Materials", desc: "Upload & organize study content", to: "/materials", color: "from-teal/10 to-blush/40" },
  { Icon: ChatIcon, title: "Ask AI", desc: "Chat with AI about your materials", to: "/chat", color: "from-mist/60 to-sky/15" },
  { Icon: QuizIcon, title: "Quizzes", desc: "Test your knowledge", to: "/quiz", color: "from-sky/15 to-teal/10" },
  { Icon: CardsIcon, title: "Flashcards", desc: "Interview & exam prep", to: "/flashcards", color: "from-aqua/15 to-mist/50" },
  { Icon: VideoIcon, title: "Videos", desc: "Curated learning resources", to: "/videos", color: "from-mist/60 to-teal/10" },
  { Icon: TrophyIcon, title: "Certificates", desc: "View your achievements", to: "/certificates", color: "from-sky/20 to-aqua/10" }
];

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ quizzes: 0, materials: 0, avgScore: 0 });

  useEffect(() => {
    (async () => {
      try {
        const [quizRes, matRes] = await Promise.all([
          api.get("/quiz/attempts"),
          api.get("/materials")
        ]);
        const attempts = quizRes.data || [];
        const avgScore =
          attempts.length > 0
            ? Math.round(
                attempts.reduce((sum, a) => sum + (a.score / a.total) * 100, 0) / attempts.length
              )
            : 0;
        setStats({
          quizzes: attempts.length,
          materials: (matRes.data || []).length,
          avgScore
        });
      } catch (e) {
        console.error(e);
      }
    })();
  }, []);

  return (
    <div className="min-h-screen pb-12">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Hero */}
        <div className="panel-dark p-8 md:p-10 mb-8 relative overflow-hidden animate-popIn">
          <div className="orb w-56 h-56 -top-16 -right-16 opacity-70" />
          <div className="orb orb-blush w-40 h-40 bottom-0 left-10 opacity-40" />
          <div className="relative flex flex-col md:flex-row items-center gap-6">
            <div className="flex-1 text-center md:text-left">
              <p className="text-blush font-bold text-sm uppercase tracking-widest mb-2">Study Hub</p>
              <h1 className="font-display text-3xl md:text-4xl font-bold text-white mb-2 flex items-center justify-center md:justify-start gap-2">
                Welcome back, {user.name.split(" ")[0]}! <WaveIcon size={26} className="text-blush" />
              </h1>
              <p className="text-mist text-lg">
                You're on your way to mastery. Keep the momentum going.
              </p>
            </div>
            <Mascot size={140} speak={false} mood="happy" />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 md:gap-4 mb-10">
          <div className="card-solid p-4 md:p-6 text-center card-hover">
            <div className="text-3xl md:text-4xl font-display font-extrabold text-deep">{stats.materials}</div>
            <div className="text-xs md:text-sm text-steel font-semibold mt-1">Materials uploaded</div>
          </div>
          <div className="card-solid p-4 md:p-6 text-center card-hover">
            <div className="text-3xl md:text-4xl font-display font-extrabold text-deep">{stats.quizzes}</div>
            <div className="text-xs md:text-sm text-steel font-semibold mt-1">Quizzes attempted</div>
          </div>
          <div className="card-solid p-4 md:p-6 text-center card-hover">
            <div className="text-3xl md:text-4xl font-display font-extrabold text-teal">{stats.avgScore}%</div>
            <div className="text-xs md:text-sm text-steel font-semibold mt-1">Average score</div>
          </div>
        </div>

        <h2 className="font-display text-xl font-bold text-navy mb-4">What's next?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {DASHBOARD_CARDS.map((card, i) => (
            <Link
              key={card.to}
              to={card.to}
              className={`card-solid card-hover p-6 cursor-pointer group bg-gradient-to-br ${card.color} animate-popIn`}
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <div className="icon-chip mb-3 group-hover:animate-wiggle">
                <card.Icon size={22} />
              </div>
              <h3 className="font-display font-bold text-navy group-hover:text-deep transition">
                {card.title}
              </h3>
              <p className="text-sm text-steel mt-1">{card.desc}</p>
            </Link>
          ))}
        </div>

        <div className="card-solid p-6 md:p-8 mt-10 bg-gradient-to-r from-sky/10 to-blush/30 flex flex-col md:flex-row items-center gap-6">
          <div className="flex-1 text-center md:text-left">
            <h3 className="font-display text-lg font-bold text-deep mb-2">Getting started?</h3>
            <p className="text-steel mb-4">
              Create a study plan based on your exam and deadline. I'll fetch resources, quiz you, and track your progress.
            </p>
            <Link to="/plan" className="btn-primary">
              View your study plan →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
