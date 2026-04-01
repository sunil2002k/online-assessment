import { Link } from "react-router-dom";
import "../App.css";

export default function Home() {
  return (
    <div className="home">
      <div className="home-card">
        <h1>Real Estate Portal</h1>
        <p>Please log in or sign up to continue</p>

        <div className="home-buttons">
          <Link to="/login">
            <button className="login-btn">Login</button>
          </Link>

          <Link to="/signup">
            <button className="signup-btn">Sign Up</button>
          </Link>
        </div>
      </div>
    </div>
  );
}