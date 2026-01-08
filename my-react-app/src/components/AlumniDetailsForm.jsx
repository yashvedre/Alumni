import React, { useState } from "react";
import { db, auth } from "../firebase";
import { doc, updateDoc, serverTimestamp } from "firebase/firestore";

export default function AlumniDetailsForm({ currentUser }) {
  const [form, setForm] = useState({
    gender: "",
    currentCity: "",
    company: "",
    jobTitle: "",
    phone: "",
    address: "",
  });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setSaved(false);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);

    try {
      const userRef = doc(db, "users", auth.currentUser.uid);
      await updateDoc(userRef, {
        alumniProfile: { ...form },
        profileUpdatedAt: serverTimestamp(),
      });
      setSaved(true);
    } catch (err) {
      console.error(err);
      alert("Failed to save details.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-hero">
          <div>
            <div className="auth-logo">
              <div className="auth-logo-badge">A</div>
              <div className="auth-logo-text">Alumni Connect</div>
            </div>
            <h1 className="auth-title">Complete your alumni profile.</h1>
            <p className="auth-subtitle">
              This helps your juniors and faculty to know where you are and
              what you&apos;re doing.
            </p>
          </div>
          <p className="auth-footer-text">
            You can edit this information later from your dashboard.
          </p>
        </div>

        <div className="auth-form-wrapper">
          <div className="auth-card">
            <div className="auth-card-header">
              <h2 className="auth-heading">
                Welcome, {currentUser.full_name || "Alumni"}
              </h2>
              <p className="auth-caption">
                Tell us about your current work and residence.
              </p>
            </div>

            {saved && (
              <div
                style={{
                  padding: "7px 9px",
                  borderRadius: 8,
                  background: "#dcfce7",
                  border: "1px solid #bbf7d0",
                  color: "#166534",
                  fontSize: 12,
                  marginBottom: 10,
                }}
              >
                Details saved successfully!
              </div>
            )}

            <form className="auth-form" onSubmit={handleSubmit}>
              <div className="auth-field">
                <label className="auth-label">Gender</label>
                <div className="auth-input-wrapper">
                  <span className="auth-input-icon">⚧</span>
                  <select
                    name="gender"
                    className="auth-input"
                    value={form.gender}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="auth-field">
                <label className="auth-label">Current city</label>
                <div className="auth-input-wrapper">
                  <span className="auth-input-icon">📍</span>
                  <input
                    name="currentCity"
                    className="auth-input"
                    placeholder="City, Country"
                    value={form.currentCity}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="auth-field">
                <label className="auth-label">Company / Organization</label>
                <div className="auth-input-wrapper">
                  <span className="auth-input-icon">🏢</span>
                  <input
                    name="company"
                    className="auth-input"
                    placeholder="Where are you working?"
                    value={form.company}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="auth-field">
                <label className="auth-label">Job title / Role</label>
                <div className="auth-input-wrapper">
                  <span className="auth-input-icon">💼</span>
                  <input
                    name="jobTitle"
                    className="auth-input"
                    placeholder="Software Engineer, Manager, etc."
                    value={form.jobTitle}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="auth-field">
                <label className="auth-label">Phone number</label>
                <div className="auth-input-wrapper">
                  <span className="auth-input-icon">📞</span>
                  <input
                    name="phone"
                    className="auth-input"
                    placeholder="Optional contact number"
                    value={form.phone}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="auth-field">
                <label className="auth-label">Residential address</label>
                <div className="auth-input-wrapper">
                  <span className="auth-input-icon">🏠</span>
                  <textarea
                    name="address"
                    className="auth-input"
                    style={{ minHeight: 60, paddingTop: 10 }}
                    placeholder="Street, Area, City, PIN"
                    value={form.address}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <button
                type="submit"
                className="auth-submit-btn"
                disabled={saving}
              >
                {saving ? "Saving..." : "Save details"}
              </button>
            </form>

            <p className="auth-bottom-hint">
              After saving, you can continue exploring alumni features like
              events, directory, etc.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
