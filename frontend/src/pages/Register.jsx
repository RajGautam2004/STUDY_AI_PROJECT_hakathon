import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";
import Mascot from "../components/Mascot.jsx";
import { RocketIcon } from "../components/Icons.jsx";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await api.post("/auth/register", { name, email, password });
      login(data.token, data.user);
      navigate("/onboarding");
    } catch (err) {
      setError(err.response?.data?.error || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[90vh] flex items-center justify-center px-4 py-10 relative overflow-hidden">
      <div className="orb w-48 h-48 top-10 right-0" />
      <div className="orb orb-blush w-40 h-40 bottom-0 -left-10" style={{ animationDelay: "1s" }} />

      <div className="w-full max-w-md relative animate-popIn">
        <div className="flex justify-center mb-4">
          <Mascot size={130} mood="curious" message="Hi! I'm Nova. Let's set up your study space!" />
        </div>
        <div className="card-solid p-8">
          <h1 className="font-display text-2xl font-bold text-navy mb-1">Create your account</h1>
          <p className="text-sm text-steel mb-6">Start your personalised study journey.</p>

          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="label">Name</label>
              <input className="input" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
            </div>
            <div>
              <label className="label">Email</label>
              <input
                className="input"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="label">Password</label>
              <input
                className="input"
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
              />
            </div>
            {error && <p className="text-bad text-sm font-semibold bg-bad/10 rounded-xl px-3 py-2">{error}</p>}
            <button className="btn-primary w-full" disabled={loading}>
              {loading ? "Creating account..." : <span className="inline-flex items-center gap-1.5">Create account <RocketIcon size={16} /></span>}
            </button>
          </form>

          <p className="text-sm text-steel mt-6 text-center">
            Already have an account?{" "}
            <Link to="/login" className="text-deep font-bold hover:underline">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
