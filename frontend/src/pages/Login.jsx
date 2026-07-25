import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";
import Mascot from "../components/Mascot.jsx";
import { SparkleIcon } from "../components/Icons.jsx";

export default function Login() {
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
      const { data } = await api.post("/auth/login", { email, password });
      login(data.token, data.user);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.error || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[90vh] flex items-center justify-center px-4 py-10 relative overflow-hidden">
      {/* decorative floating blobs */}
      <div className="orb orb-blush w-40 h-40 -top-10 -left-10" />
      <div className="orb w-56 h-56 bottom-0 right-0" style={{ animationDelay: "1.5s" }} />

      <div className="w-full max-w-md relative animate-popIn">
        <div className="flex justify-center mb-4">
          <Mascot size={130} mood="happy" message="Welcome back! Let's pick up where you left off." />
        </div>
        <div className="card-solid p-8">
          <h1 className="font-display text-2xl font-bold text-navy mb-1">Log in</h1>
          <p className="text-sm text-steel mb-6">Continue your study journey.</p>

          <form onSubmit={submit} className="space-y-4">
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
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
            </div>
            {error && <p className="text-bad text-sm font-semibold bg-bad/10 rounded-xl px-3 py-2">{error}</p>}
            <button className="btn-primary w-full" disabled={loading}>
              {loading ? "Logging in..." : <span className="inline-flex items-center gap-1.5">Log in <SparkleIcon size={16} /></span>}
            </button>
          </form>

          <p className="text-sm text-steel mt-6 text-center">
            New here?{" "}
            <Link to="/register" className="text-deep font-bold hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
