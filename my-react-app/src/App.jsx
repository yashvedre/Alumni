
import "./App.css";
import ImageCarousel from "./components/ImageCarousel";
import convocationImg from "./assets/vpm-convocation-2.jpg";
import VPM from "./assets/vpm 1.webp";
import FacultyDashboard from "./pages/FacultyDashboard";
import AddFaculty from "./pages/AddFaculty";


import { Routes, Route, Link } from "react-router-dom"; 
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Signup from "./pages/Signup";
import "./styles/auth.css";

function Home() {
  return (
    <div>
     
      <div
        className="branding-bar"
        style={{ display: "flex", alignItems: "center", padding: "12px 20px" }}
      >
        <img
          src={VPM}
          alt="VPM Logo"
          className="logo"
          style={{
            width: 68,
            height: 68,
            objectFit: "contain",
            marginRight: 12,
          }}
        />
        <div className="branding-text">
          <h1 style={{ margin: 0, fontSize: 20 }}>VPM Polytechnic</h1>
          <p style={{ margin: 0, fontSize: 12 }}>VPM Alumni Association</p>
        </div>
      </div>

      
      <nav
        className="nav-bar"
        style={{ padding: "10px 20px", background: "#f7f7f7" }}
      >
        <ul
          style={{
            listStyle: "none",
            margin: 0,
            padding: 0,
            display: "flex",
            gap: 18,
          }}
        >
          <li>
            <a href="/" style={{ textDecoration: "none" }}>
              Home
            </a>
          </li>
          <li>
            <a href="#about" style={{ textDecoration: "none" }}>
              About Us
            </a>
          </li>
          <li>
          <Link to="/dashboard" style={{ textDecoration: "none" }}>
             Alumni Directory
         </Link>
          </li>

          <li>
            <a href="#events" style={{ textDecoration: "none" }}>
              Events
            </a>
          </li>
        </ul>
      </nav>

      
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-image-wrap">
            <img
              src={convocationImg}
              alt="Convocation"
              className="hero-image"
            />
            <div className="hero-overlay">
              <h2>Alumni Association</h2>
              <p>students, building the future together.</p>
             
              <Link to="/login" className="btn">
                Login
              </Link>
            </div>
          </div>
        </div>
      </section>

      
      <div style={{ margin: "20px" }}>
        <h3 style={{ marginBottom: 10 }}>Highlights</h3>
        <ImageCarousel />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/add-faculty" element={<AddFaculty />} />
      <Route path="/faculty" element={<FacultyDashboard />} />
    </Routes>
  );
}
