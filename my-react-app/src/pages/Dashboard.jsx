import React, { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import VerificationForm from "../components/VerificationForm";
import AlumniDetailsForm from "../components/AlumniDetailsForm";

export default function Dashboard() {
  const [userDoc, setUserDoc] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const unsub = auth.onAuthStateChanged(async (user) => {
      if (!user) {
        navigate("/login");
        return;
      }

      const ref = doc(db, "users", user.uid);
      const snap = await getDoc(ref);

      if (snap.exists()) {
        setUserDoc({ id: snap.id, ...snap.data() });
      }
      setLoading(false);
    });

    return () => unsub();
  }, [navigate]);

  if (loading) return <div style={{ padding: 24 }}>Loading...</div>;
  if (!userDoc) return <div style={{ padding: 24 }}>User record not found.</div>;

  // not verified → show college verification form
  if (!userDoc.isVerified) {
    return (
      <VerificationForm
        currentUser={userDoc}
        onVerified={(updated) => setUserDoc(updated)}
      />
    );
  }

  // verified → show alumni details form
  return <AlumniDetailsForm currentUser={userDoc} />;
}
