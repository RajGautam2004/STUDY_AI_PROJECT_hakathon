import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import {
  HomeIcon,
  MapIcon,
  BookIcon,
  ChatIcon,
  QuizIcon,
  CardsIcon,
  VideoIcon,
  TrophyIcon,
  RobotIcon,
  MenuIcon,
  CloseIcon
} from "./Icons.jsx";

const links = [
  { to: "/dashboard", label: "Home", Icon: HomeIcon },
  { to: "/plan", label: "Plan", Icon: MapIcon },
  { to: "/materials", label: "Materials", Icon: BookIcon },
  { to: "/chat", label: "Ask AI", Icon: ChatIcon },
  { to: "/quiz", label: "Quiz", Icon: QuizIcon },
  { to: "/flashcards", label: "Cards", Icon: CardsIcon },
  { to: "/videos", label: "Videos", Icon: VideoIcon },
  { to: "/certificates", label: "Awards", Icon: TrophyIcon }
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  if (!user) return null;

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-white/70 backdrop-blur-lg border-b border-white/60">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex items-center gap-4">
          <div
            className="font-display font-extrabold text-xl text-navy flex items-center gap-2 cursor-pointer"
            onClick={() => navigate("/dashboard")}
          >
            <span className="w-9 h-9 rounded-full flex items-center justify-center text-white shadow-popSm animate-bob icon-chip">
              <RobotIcon size={18} />
            </span>
            <span className="hidden sm:inline shimmer-text">StudyMate</span>
          </div>

          <nav className="hidden lg:flex items-center gap-1 flex-1 justify-center bg-white/60 rounded-full p-1.5 border border-white shadow-inner">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `tab-btn flex items-center gap-1.5 whitespace-nowrap ${
                    isActive ? "tab-btn-active" : "tab-btn-inactive"
                  }`
                }
              >
                <l.Icon size={16} />
                <span className="hidden xl:inline">{l.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-3">
            <span className="text-sm text-steel font-semibold hidden md:inline">
              Hi, {user.name.split(" ")[0]}
            </span>
            <button onClick={() => setOpen(!open)} className="icon-btn lg:hidden" aria-label="Menu">
              {open ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
            </button>
            <button onClick={() => { logout(); navigate("/login"); }} className="btn-secondary !px-4 !py-2 text-sm hidden lg:inline-flex">
              Log out
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="lg:hidden bg-white/95 backdrop-blur-lg border-b border-mist px-4 py-3 animate-popIn">
          <div className="grid grid-cols-4 gap-2">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex flex-col items-center gap-1 py-2.5 rounded-2xl text-xs font-bold transition ${
                    isActive ? "bg-sky/15 text-deep" : "text-steel"
                  }`
                }
              >
                <l.Icon size={19} />
                {l.label}
              </NavLink>
            ))}
          </div>
          <button
            onClick={() => { logout(); navigate("/login"); }}
            className="btn-secondary w-full mt-3 text-sm"
          >
            Log out
          </button>
        </div>
      )}
    </header>
  );
}
