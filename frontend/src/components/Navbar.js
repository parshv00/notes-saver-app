import React from "react";
import { Link } from "react-router-dom";

export default function Navbar({ user, onLogout }) {
  return (
    <nav className="nav">
      <Link to="/">Notes Saver</Link>
      <div>
        {user ? (
          <>
            <span>{user.name}</span>
            <button onClick={onLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            &nbsp;|&nbsp;
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
