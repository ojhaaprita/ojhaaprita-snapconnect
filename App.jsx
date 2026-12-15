import React from "react";
import "./App.css";

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <h1>👻 SnapConnect</h1>
        <input placeholder="Search friends..." />
        <button>Login</button>
      </nav>

      <div className="welcome">
        <h1>Welcome to SnapConnect 💛</h1>
        <p>Share your moments with friends!</p>
        <button>Get Started</button>
      </div>

      <div className="stories">
        <h2>Stories</h2>
        <div className="story-list">
          <div className="story">➕<p>Add Story</p></div>
          <div className="story">👩<p>Priya</p></div>
          <div className="story">😊<p>Friends</p></div>
          <div className="story">🌸<p>Riya</p></div>
        </div>
      </div>
    </div>
  );
}

export default App;
