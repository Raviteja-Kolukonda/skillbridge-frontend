import React from "react";
import { Link } from "react-router-dom";

function Navbar({ user, setUser }) {

  return (

    <div className="p-3 bg-light text-center">

      {/* BEFORE LOGIN */}

      {!user && (
        <>
          <Link
            to="/login"
            className="btn btn-primary me-2"
          >
            Login
          </Link>

          <Link
            to="/signup"
            className="btn btn-warning"
          >
            Signup
          </Link>
        </>
      )}

      {/* AFTER LOGIN */}

      {user && (
        <>

          <Link
            to="/dashboard"
            className="btn btn-secondary me-2"
          >
            Projects
          </Link>

          <Link
            to="/myapplications"
            className="btn btn-secondary me-2"
          >
            My Applications
          </Link>

          <Link
            to="/admin"
            className="btn btn-warning me-2"
          >
            Admin
          </Link>

          <button
            className="btn btn-dark"
            onClick={() =>
              window.location.href = "/profile"
            }
          >
            Profile
          </button>

        </>
      )}

    </div>
  );
}

export default Navbar;