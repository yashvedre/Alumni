// src/App.jsx
import "./App.css";
import ImageCarousel from "./components/ImageCarousel";
import convocationImg from "./assets/vpm-convocation-2.jpg";
import VPM from "./assets/vpm 1.webp";

import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Signup from "./pages/Signup";
import "./styles/auth.css"; // ➜ NEW

function Home() {
  return (
    <div>
      {/* Top Branding Bar */}
      <div className="branding-bar" style={{ display: "flex", alignItems: "center", padding: "12px 20px" }}>
        <img src={VPM} alt="VPM Logo" className="logo" style={{ width: 68, height: 68, objectFit: "contain", marginRight: 12 }} />
        <div className="branding-text">
          <h1 style={{ margin: 0, fontSize: 20 }}>VPM Polytechnic</h1>
          <p style={{ margin: 0, fontSize: 12 }}>VPM Alumni Association</p>
        </div>
      </div>

      {/* Secondary Navigation Bar */}
      <nav className="nav-bar" style={{ padding: "10px 20px", background: "#f7f7f7" }}>
        <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", gap: 18 }}>
          <li><a href="/" style={{ textDecoration: "none" }}>Home</a></li>
          <li><a href="#about" style={{ textDecoration: "none" }}>About Us</a></li>
          <li><a href="#directory" style={{ textDecoration: "none" }}>Alumni Directory</a></li>
          <li><a href="#events" style={{ textDecoration: "none" }}>Events</a></li>
        </ul>
      </nav>

      {/* Hero Section */}
<section className="hero">
  <div className="hero-inner">
    <div className="hero-image-wrap">
      <img src={convocationImg} alt="Convocation" className="hero-image" />
      <div className="hero-overlay">
        <h2>Alumni Association</h2>
        <p>students, building the future together.</p>
        <button className="btn">Learn More</button>
      </div>
    </div>
  </div>
</section>


      {/* Carousel Section */}
      <div style={{ margin: "20px" }}>
        <h3 style={{ marginBottom: 10 }}>Highlights</h3>
        <ImageCarousel />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      {/* Top-right quick links so you can easily navigate */}
      <div style={{ position: "fixed", top: 8, right: 12, zIndex: 999 }}>
        <Link to="/login" style={{ marginRight: 8 }}>Login</Link>
        <Link to="/signup">Signup</Link>
      </div>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/signup" element={<Signup />} />
        {/* Add other routes here later: /dashboard /admin etc. */}
      </Routes>
    </BrowserRouter>
  );
}
