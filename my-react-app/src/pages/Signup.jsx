// src/pages/Signup.jsx
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { auth, db } from "../firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";

export default function Signup() {
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    password: "",
    batch: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const userCred = await createUserWithEmailAndPassword(
        auth,
        form.email,
        form.password
      );

      await setDoc(doc(db, "users", userCred.user.uid), {
        full_name: form.full_name,
        email: form.email,
        batch: form.batch,
        role: "alumni",
        createdAt: serverTimestamp(),
      });

      navigate("/login");
    } catch (err) {
  console.error(err);
  setError(err.code || err.message || "Failed to create account.");
}
finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        {/* Left side / hero */}
        <div className="auth-hero">
          <div>
            <div className="auth-logo">
              <div className="auth-logo-badge">A</div>
              <div className="auth-logo-text">Alumni Connect</div>
            </div>
            <h1 className="auth-title">Join the alumni network.</h1>
            <p className="auth-subtitle">
              Create your account to stay in touch with your classmates, get
              job referrals, and hear about campus events first.
            </p>
            <div className="auth-tags">
              <span className="auth-tag">Instant Access</span>
              <span className="auth-tag">Campus News</span>
              <span className="auth-tag">Mentorship</span>
            </div>
            <div className="auth-stats">
              <div className="auth-stat">
                <div className="auth-stat-label">Avg. Response</div>
                <div className="auth-stat-value">&lt; 24 hours</div>
              </div>
              <div className="auth-stat">
                <div className="auth-stat-label">Active Mentors</div>
                <div className="auth-stat-value">150+ alumni</div>
              </div>
            </div>
          </div>

          <p className="auth-footer-text">
            Your profile helps juniors and peers to easily connect with you.
          </p>
        </div>

        {/* Right side / form */}
        <div className="auth-form-wrapper">
          <div className="auth-card">
            <div className="auth-card-header">
              <h2 className="auth-heading">Create your alumni account</h2>
              <p className="auth-caption">
                It only takes a minute. Use your active email ID.
              </p>
              <p className="auth-toggle-text">
                Already have an account?{" "}
                <Link to="/login">
                  Sign in
                </Link>
              </p>
            </div>

            {error && <div className="auth-error">{error}</div>}

            <form className="auth-form" onSubmit={handleSubmit}>
              <div className="auth-field">
                <label className="auth-label">Full name</label>
                <div className="auth-input-wrapper">
                  <span className="auth-input-icon">👤</span>
                  <input
                    name="full_name"
                    className="auth-input"
                    placeholder="Your name as per records"
                    value={form.full_name}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="auth-field">
                <label className="auth-label">Email address</label>
                <div className="auth-input-wrapper">
                  <span className="auth-input-icon">✉️</span>
                  <input
                    type="email"
                    name="email"
                    className="auth-input"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="auth-field">
                <label className="auth-label">Password</label>
                <div className="auth-input-wrapper">
                  <span className="auth-input-icon">🔒</span>
                  <input
                    type="password"
                    name="password"
                    className="auth-input"
                    placeholder="At least 6 characters"
                    value={form.password}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="auth-field">
                <label className="auth-label">Passout batch</label>
                <div className="auth-input-wrapper">
                  <span className="auth-input-icon">🎓</span>
                  <input
                    name="batch"
                    className="auth-input"
                    placeholder="e.g. 2024"
                    value={form.batch}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <button
                type="submit"
                className="auth-submit-btn"
                disabled={loading}
              >
                {loading ? "Creating your account..." : "Sign up"}
              </button>
            </form>

            <p className="auth-bottom-hint">
              By creating an account, you agree to receive important updates
              related to alumni events and opportunities.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
