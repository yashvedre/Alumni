// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// 🔹 Your Firebase config (keep the one Firebase gave you)
const firebaseConfig = {
  apiKey: "AIzaSyDQvZej-SH6RgQ7hIgvxO8RP66iu66gnlM",
  authDomain: "alumni-8b352.firebaseapp.com",
  projectId: "alumni-8b352",
  storageBucket: "alumni-8b352.firebasestorage.app",
  messagingSenderId: "854261512420",
  appId: "1:854261512420:web:4c670f9e1397aa77f214f1",
  measurementId: "G-WNZ21JZT87"
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Export Auth and Firestore to use in Login/Signup
export const auth = getAuth(app);
export const db = getFirestore(app);
const secondaryApp = initializeApp(firebaseConfig, "Secondary");
export const secondaryAuth = getAuth(secondaryApp);

export default app;
