import { Link } from "react-router-dom";
import "../App.css";

export default function Home() {
  return (
    <div className="home">
      <div className="home-card">
        <h1>Real Estate Portal</h1>
        <p>Find your next home or manage your listings with ease.</p>

        <div className="home-buttons">
          <Link to="/login" className="btn login-btn">
            Login
          </Link>

          <Link to="/signup" className="btn signup-btn">
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
}