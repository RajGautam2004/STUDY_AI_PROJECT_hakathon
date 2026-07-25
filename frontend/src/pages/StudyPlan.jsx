import React, { useEffect, useState } from "react";
import api from "../api.js";
import Mascot from "../components/Mascot.jsx";
import { CheckIcon } from "../components/Icons.jsx";

export default function StudyPlan() {
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get("/studyplan/latest");
        setPlan(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Mascot size={110} mood="thinking" message="Loading your roadmap..." />
      </div>
    );
  }
  if (!plan) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <Mascot mood="curious" message="No study plan yet. Go create one in onboarding!" size={120} />
      </div>
    );
  }

  const { plan: p } = plan;
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="panel-dark p-6 md:p-8 mb-8 flex flex-col md:flex-row items-center gap-6">
        <Mascot size={100} speak={false} mood="happy" />
        <div className="text-center md:text-left">
          <p className="text-sky font-bold text-xs uppercase tracking-widest mb-1">Your roadmap</p>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-white mb-1">{p.summary}</h1>
          <p className="text-mist">
            {p.totalDays || "~"} days to master the material. Follow the timeline below.
          </p>
        </div>
      </div>

      {p.weeks && p.weeks.map((week, wi) => (
        <div key={week.weekNumber} className="mb-8 animate-popIn" style={{ animationDelay: `${wi * 0.08}s` }}>
          <div className="flex items-center gap-3 mb-4">
            <span className="w-9 h-9 rounded-full bg-gradient-to-br from-sky to-teal text-white font-display font-bold flex items-center justify-center shadow-popSm shrink-0">
              {week.weekNumber}
            </span>
            <h2 className="font-display text-xl font-bold text-deep">{week.theme}</h2>
          </div>
          <div className="space-y-3 md:pl-4 md:border-l-2 md:border-dashed md:border-mist">
            {week.days && week.days.map((day) => (
              <div key={day.date} className="card-solid p-4 md:p-5 card-hover">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-display font-bold text-navy">{day.date}</h3>
                  <span className="badge">{day.hours || "?"}h</span>
                </div>
                <p className="text-steel text-sm mb-2"><strong className="text-deep">Focus:</strong> {day.focus}</p>
                <ul className="text-sm text-steel space-y-1">
                  {day.tasks && day.tasks.map((task, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckIcon size={14} className="text-teal shrink-0" /> {task}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
