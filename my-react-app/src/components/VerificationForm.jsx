import React, { useState } from "react";
import { auth, db } from "../firebase";
import {
  collection,
  query,
  where,
  getDocs,
  doc,
  updateDoc,
  serverTimestamp,
} from "firebase/firestore";

export default function VerificationForm({ currentUser, onVerified }) {
  const [form, setForm] = useState({
    full_name: currentUser.full_name || "",
    department: "",
    passingYear: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const studentsRef = collection(db, "students");

      const q = query(
        studentsRef,
        where("full_name", "==", form.full_name.trim()),
        where("department", "==", form.department),
        where("passingYear", "==", Number(form.passingYear))
      );

      const snap = await getDocs(q);

      if (snap.empty) {
        setError(
          "Details do not match our college records. Check name, department and passing year."
        );
        setLoading(false);
        return;
      }

      // first matching student
      const studentDoc = snap.docs[0];

      // mark user as verified
      const userRef = doc(db, "users", auth.currentUser.uid);
      await updateDoc(userRef, {
        isVerified: true,
        verifiedAt: serverTimestamp(),
        studentRecordId: studentDoc.id,
      });

      const updatedUser = {
        ...currentUser,
        isVerified: true,
        studentRecordId: studentDoc.id,
      };

      onVerified(updatedUser);
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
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
              <div className="auth-logo-badge">A</div>
              <div className="auth-logo-text">Alumni Connect</div>
            </div>
            <h1 className="auth-title">Verify your college record.</h1>
            <p className="auth-subtitle">
              To access alumni details, confirm that you studied at this college.
            </p>
          </div>
          <p className="auth-footer-text">
            We only use this to cross-check your record. It is not shared with anyone.
          </p>
        </div>

        <div className="auth-form-wrapper">
          <div className="auth-card">
            <div className="auth-card-header">
              <h2 className="auth-heading">College Verification</h2>
              <p className="auth-caption">
                Enter the same details as in your mark sheet / college record.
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
                    value={form.full_name}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="auth-field">
                <label className="auth-label">Department</label>
                <div className="auth-input-wrapper">
                  <span className="auth-input-icon">🏫</span>
                  <select
                    name="department"
                    className="auth-input"
                    value={form.department}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select department</option>
                    <option value="CO">CO</option>
                    <option value="IF">IF</option>
                    <option value="IE">IE</option>
                    <option value="ME">ME</option>
                    <option value="CE">CE</option>
                  </select>
                </div>
              </div>

              <div className="auth-field">
                <label className="auth-label">Passing year</label>
                <div className="auth-input-wrapper">
                  <span className="auth-input-icon">🎓</span>
                  <input
                    type="number"
                    name="passingYear"
                    className="auth-input"
                    placeholder="e.g. 2024"
                    value={form.passingYear}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="auth-submit-btn"
                disabled={loading}
              >
                {loading ? "Verifying..." : "Verify & continue"}
              </button>
            </form>

            <p className="auth-bottom-hint">
              You only need to do this once. After verification you can update your
              alumni profile anytime.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
