
import React, { useState } from "react";
import { db, secondaryAuth } from "../firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";

export default function AddFaculty({ currentUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  async function handleAdd(e) {
    e.preventDefault();
    setMsg("");

    if (!currentUser?.isMaster) {
      setMsg("Not authorised");
      return;
    }

    try {
      
      const cred = await createUserWithEmailAndPassword(
        secondaryAuth,
        email,
        password
      );

      
      await setDoc(doc(db, "users", cred.user.uid), {
        email,
        role: "faculty",
        isMaster: false,
        createdAt: serverTimestamp(),
      });

      setMsg("Faculty account created successfully");
      setEmail("");
      setPassword("");
    } catch (err) {
      console.error(err);
      setMsg(err.message);
    }
  }

  return (
    <div style={{ padding: 24 }}>
      <h3>Add Faculty</h3>
      <form onSubmit={handleAdd}>
        <input
          placeholder="Faculty email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <br /><br />
        <input
          type="password"
          placeholder="Temporary password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <br /><br />
        <button type="submit">Create Faculty</button>
      </form>
      {msg && <p>{msg}</p>}
    </div>
  );
}
