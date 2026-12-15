import React, { useState } from "react";
import "./App.css";

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [isSignup, setIsSignup] = useState(false);

  return (
    <div className="app">

      <nav className="navbar">
        <h1>👻 SnapConnect</h1>

        <input placeholder="Search friends..." />

        <button onClick={() => {
          setShowLogin(true);
          setIsSignup(false);
        }}>
          Login
        </button>
      </nav>

      <div className="welcome">
        <h1>Welcome to SnapConnect 💛</h1>
        <p>Share your moments with friends!</p>

        <button onClick={() => {
          setShowLogin(true);
          setIsSignup(true);
        }}>
          Get Started
        </button>
      </div>

      {showLogin && (
        <div className="auth-box">
          <h2>{isSignup ? "Create Account" : "Login"}</h2>

          {isSignup && (
            <input placeholder="Your Name" />
          )}

          <input placeholder="Email Address" />
          <input type="password" placeholder="Password" />

          <button onClick={() => alert("Welcome to SnapConnect!")}>
            {isSignup ? "Sign Up" : "Login"}
          </button>

          <p onClick={() => setIsSignup(!isSignup)}>
            {isSignup
              ? "Already have an account? Login"
              : "New here? Sign Up"}
          </p>

          <button onClick={() => setShowLogin(false)}>
            Close
          </button>
        </div>
      )}

      <div className="stories">
        <h2>Stories</h2>

        <div className="story-list">
          <div className="story">➕<p>Add Story</p></div>
          <div className="story">👩<p>Aprita</p></div>
          <div className="story">😊<p>Friends</p></div>
          <div className="story">🌸<p>Amandeepa</p></div>
        </div>
      </div>

    </div>
  );
}

export default App;