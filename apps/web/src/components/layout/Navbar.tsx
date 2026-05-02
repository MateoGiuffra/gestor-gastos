import React from "react";
import { useAuth } from "../../context/AuthContext";

export const Navbar: React.FC = () => {
  const { user, logout, isInitializing: loading } = useAuth();

  if (loading) return null;

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <a href="/">GestorGastos</a>
      </div>
      <div className="nav-links">
        {user ? (
          <>
            <span className="welcome-text">Hi, {user.username}</span>
            <button onClick={logout} className="btn-secondary">
              Log out
            </button>
          </>
        ) : (
          <>
            <a href="/login" className="nav-link">
              Log In
            </a>
            <a href="/register" className="btn-primary-sm">
              Sign Up
            </a>
          </>
        )}
      </div>
    </nav>
  );
};
