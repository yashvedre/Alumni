// src/pages/Login.jsx
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { auth } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import { signInWithEmailAndPassword } from "firebase/auth";

import "../styles/auth.css";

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

    const user = auth.currentUser;
    const snap = await getDoc(doc(db, "users", user.uid));

   if (snap.exists() && snap.data()?.role === "faculty") {
  navigate("/faculty");
} else {
  navigate("/dashboard");
}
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
        
        <div className="auth-hero">
          <div>
            <div className="auth-logo">
              <div className="auth-logo-badge">V</div>
              <div className="auth-logo-text">VPM POLYTECHNIC</div>
            </div>
            <h1 className="auth-title">How to sign in</h1>
            <p className="auth-subtitle">
              Follow these steps to log in to your alumni account.
            </p>

            <ol
              style={{
                marginTop: 12,
                paddingLeft: 20,
                fontSize: 14,
                color: "#e5e7eb",
                lineHeight: 1.6,
              }}
            >
              <li>Enter the same email you used during registration.</li>
              <li>Type your password carefully (check Caps Lock).</li>
              <li>Click on <strong>Login</strong> button.</li>
              <li>
                If you are logging in for the first time, you will be asked to
                verify your college record.
              </li>
            </ol>

            <p
              style={{
                marginTop: 16,
                fontSize: 12,
                color: "#cbd5f5",
              }}
            >
              If you don&apos;t have an account yet, use the{" "}
              <strong>Signup</strong> option first.
            </p>
          </div>

          <p className="auth-footer-text">
           
          </p>
        </div>

        {/* Right: login card */}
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
                <span className="auth-forgot">Forgot password? Contact admin.</span>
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
