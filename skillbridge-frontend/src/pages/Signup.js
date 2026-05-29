import React, { useState } from "react";
import axios from "axios";

function Signup() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const signupUser = async (e) => {

    e.preventDefault();

    try {

      await axios.post(
        "http://localhost:8080/api/users/signup",
        {
          name,
          email,
          password
        }
      );

      alert("Signup Successful");

      window.location.href = "/login";

    } catch (error) {

      console.log(error);

      alert("Signup Failed");
    }
  };

  return (

    <div
      className="d-flex justify-content-center align-items-center"
      style={{ height: "90vh" }}
    >

      <div
        className="card p-4 shadow"
        style={{
          width: "420px",
          borderRadius: "10px"
        }}
      >

        <h1 className="text-center mb-4">
          Signup
        </h1>

        <form onSubmit={signupUser}>

          <input
            type="text"
            placeholder="Enter Name"
            className="form-control mb-3"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            required
          />

          <input
            type="email"
            placeholder="Enter Email"
            className="form-control mb-3"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            required
          />

          <input
            type="password"
            placeholder="Enter Password"
            className="form-control mb-3"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            required
          />

          <button
            type="submit"
            className="btn btn-warning w-100"
          >
            Signup
          </button>

        </form>

      </div>

    </div>
  );
}

export default Signup;