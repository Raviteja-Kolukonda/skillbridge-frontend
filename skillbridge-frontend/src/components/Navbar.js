import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar({ user, setUser }) {

  const navigate = useNavigate();

  const logout = () => {

    sessionStorage.removeItem("user");

    setUser(null);

    navigate("/login");
  };

  return (

    <nav
      className="navbar navbar-expand-lg navbar-dark bg-dark px-4"
    >

      <div className="container-fluid">

        <Link
          className="navbar-brand fw-bold"
          to="/dashboard"
        >
          🚀 SkillBridge
        </Link>

        {user && (

          <div
            className="d-flex align-items-center ms-auto"
          >

            <span
              className="text-light me-4"
            >
              Welcome, {user.name} 👋
            </span>

            {user?.role === "USER" && (
  <Link
    to="/dashboard"
    className="btn btn-outline-light me-2"
  >
    Projects
  </Link>
)}

            {user?.role === "USER" && (
  <Link
    to="/my-applications"
    className="btn btn-secondary me-2"
  >
    My Applications
  </Link>
)}

{user?.role === "ADMIN" && (
 <>
  <Link
    to="/admin"
    className="btn btn-warning me-2"
  >
    Manage Projects
  </Link>

  <Link
    to="/admin-applications"
    className="btn btn-warning me-2"
  >
    Applications
  </Link>
</>

)}

            <Link
              to="/profile"
              className="btn btn-outline-info me-2"
            >
              Profile
            </Link>

            <button
              className="btn btn-danger"
              onClick={logout}
            >
              Logout
            </button>

          </div>

        )}

        {!user && (

          <div className="ms-auto">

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

          </div>

        )}

      </div>

    </nav>

  );
}

export default Navbar;