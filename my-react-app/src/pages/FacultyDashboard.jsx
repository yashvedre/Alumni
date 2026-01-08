import React, { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import {
  doc,
  getDoc,
  collection,
  query,
  where,
  getDocs,
} from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import "../styles/auth.css";

export default function FacultyDashboard() {
  const [alumni, setAlumni] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const unsub = auth.onAuthStateChanged(async (user) => {
      if (!user) {
        navigate("/login");
        return;
      }

      try {
        const uSnap = await getDoc(doc(db, "users", user.uid));
        if (!uSnap.exists() || uSnap.data().role !== "faculty") {
          navigate("/dashboard");
          return;
        }

        const q = query(
          collection(db, "users"),
          where("role", "==", "alumni"),
          where("isVerified", "==", true)
        );

        const snap = await getDocs(q);
        setAlumni(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      } catch (err) {
        console.error(err);
        setError("Failed to load alumni data.");
      } finally {
        setLoading(false);
      }
    });

    return () => unsub();
  }, [navigate]);

  return (
    <div className="dashboard-page">
      
      <div className="dashboard-topbar">
        <h2>Faculty Dashboard</h2>
        <button
          className="logout-btn"
          onClick={() => auth.signOut().then(() => navigate("/login"))}
        >
          Logout
        </button>
      </div>

     
      <div className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-value">{alumni.length}</div>
          <div className="stat-label">Verified Alumni</div>
        </div>
      </div>

      
      <div className="dashboard-card">
        <h3>Verified Alumni List</h3>

        {loading && <p>Loading alumni data…</p>}
        {error && <p className="auth-error">{error}</p>}

        {!loading && alumni.length === 0 && (
          <p>No verified alumni found.</p>
        )}

        {!loading && alumni.length > 0 && (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Batch</th>
                </tr>
              </thead>
              <tbody>
                {alumni.map((a) => (
                  <tr key={a.id}>
                    <td>{a.full_name}</td>
                    <td>{a.email}</td>
                    <td>{a.batch || "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
