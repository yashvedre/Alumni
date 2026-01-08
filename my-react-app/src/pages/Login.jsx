// src/pages/Login.jsx
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { auth } from "../firebase";
import { signInWithEmailAndPassword } from "firebase/auth";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/dashboard");   // new
// redirect after login
    } catch (err) {
      console.error(err);
      setError("Invalid email or password.");
    } finally {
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
            <h1 className="auth-title">Welcome back, Alumni.</h1>
            <p className="auth-subtitle">
              Access your alumni dashboard, stay connected with your batchmates,
              and never miss campus updates.
            </p>
            <div className="auth-tags">
              <span className="auth-tag">Verified Alumni</span>
              <span className="auth-tag">Job Referrals</span>
              <span className="auth-tag">Events & Meets</span>
            </div>
            <div className="auth-stats">
              <div className="auth-stat">
                <div className="auth-stat-label">Registered</div>
                <div className="auth-stat-value">2,340+ alumni</div>
              </div>
              <div className="auth-stat">
                <div className="auth-stat-label">Ongoing</div>
                <div className="auth-stat-value">5 campus events</div>
              </div>
            </div>
          </div>

          <p className="auth-footer-text">
            Secure login powered by Firebase Authentication.
          </p>
        </div>

        {/* Right side / form */}
        <div className="auth-form-wrapper">
          <div className="auth-card">
            <div className="auth-card-header">
              <h2 className="auth-heading">Sign in to your account</h2>
              <p className="auth-caption">
                Enter the email and password you used during signup.
              </p>
              <p className="auth-toggle-text">
                New here?{" "}
                <Link to="/signup">
                  Create an account
                </Link>
              </p>
            </div>

            {error && <div className="auth-error">{error}</div>}

            <form className="auth-form" onSubmit={handleSubmit}>
              <div className="auth-field">
                <label className="auth-label">Email address</label>
                <div className="auth-input-wrapper">
                  <span className="auth-input-icon">✉️</span>
                  <input
                    type="email"
                    className="auth-input"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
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
                    className="auth-input"
                    placeholder="Your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="auth-extra-row">
                <label className="auth-remember">
                  <input type="checkbox" />
                  Remember me
                </label>
                <span className="auth-forgot">Forgot password?</span>
              </div>

              <button
                type="submit"
                className="auth-submit-btn"
                disabled={loading}
              >
                {loading ? "Signing you in..." : "Login"}
              </button>
            </form>

            <p className="auth-bottom-hint">
              This is a secure area. Please do not share your credentials with
              anyone.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
