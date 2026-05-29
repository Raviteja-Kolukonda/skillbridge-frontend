import React, { useState, useEffect } from "react";

import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Navbar from "./components/Navbar";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Admin from "./pages/Admin";
import MyApplications from "./pages/MyApplications";
import ProjectDetails from "./pages/ProjectDetails";
import Profile from "./pages/Profile";
import AdminApplications from "./pages/AdminApplications";

function App() {

  const [user, setUser] = useState(null);

  // SESSION STORAGE LOGIN
  useEffect(() => {

    const storedUser = sessionStorage.getItem("user");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

  }, []);

  return (

    <Router>

      <Navbar
        user={user}
        setUser={setUser}
      />

      <Routes>

        {/* DEFAULT ROUTE */}
        <Route
          path="/"
          element={
            user
              ? <Navigate to="/dashboard" />
              : <Navigate to="/login" />
          }
        />

        {/* LOGIN */}
        <Route
          path="/login"
          element={
            <Login setUser={setUser} />
          }
        />

        {/* SIGNUP */}
        <Route
          path="/signup"
          element={<Signup />}
        />

        {/* DASHBOARD */}
        <Route
          path="/dashboard"
          element={
            user
              ? <Dashboard user={user} />
              : <Navigate to="/login" />
          }
        />

        {/* ADMIN */}
       <Route
  path="/admin"
  element={
    user?.role === "ADMIN"
      ? <Admin />
      : <h2>Access Denied</h2>
  }
/>
       <Route
  path="/admin-applications"
  element={
    user?.role === "ADMIN"
      ? <AdminApplications />
      : <Navigate to="/dashboard" />
  }
/>
        {/* MY APPLICATIONS */}
        <Route
          path="/my-applications"
          element={
            user
              ? <MyApplications user={user} />
              : <Navigate to="/login" />
          }
        />

        {/* PROJECT DETAILS */}
        <Route
          path="/project/:id"
          element={
            user
              ? <ProjectDetails user={user} />
              : <Navigate to="/login" />
          }
        />

        {/* PROFILE */}
        <Route
          path="/profile"
          element={
            user
              ? (
                <Profile
                  user={user}
                  setUser={setUser}
                />
              )
              : <Navigate to="/login" />
          }
        />

      </Routes>

    </Router>
  );
}

export default App;