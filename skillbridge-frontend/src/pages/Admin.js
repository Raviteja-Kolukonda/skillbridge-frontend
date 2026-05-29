import React, { useState, useEffect } from "react";
import axios from "axios";

function Admin() {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [skills, setSkills] = useState("");
  const [deadline, setDeadline] = useState("");
  const [projects, setProjects] = useState([]);

  const addProject = async (e) => {

    e.preventDefault();

    try {

      await axios.post(
  "http://localhost:8080/api/projects",
  {
    title,
    description,
    requiredSkills: skills,
    deadline
  }
);

      alert("Project Added Successfully");

      fetchProjects();

      setTitle("");
      setDescription("");
      setSkills("");
      setDeadline("");

    } catch (error) {

      console.log(error);

      alert("Failed To Add Project");
    }
  };

  useEffect(() => {
  fetchProjects();
}, []);

const fetchProjects = async () => {

  const response = await axios.get(
    "http://localhost:8080/api/projects"
  );

  setProjects(response.data);
};

const deleteProject = async (id) => {

  if (!window.confirm("Delete this project?")) {
    return;
  }

  await axios.delete(
    `http://localhost:8080/api/projects/${id}`
  );

  fetchProjects();
};

  return (

    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(to right, #667eea, #764ba2)",
        paddingTop: "40px"
      }}
    >

      {/* FORM CARD */}

      <div
        className="container"
        style={{
          maxWidth: "900px"
        }}
      >

        <div
          style={{
            background: "white",
            borderRadius: "15px",
            padding: "35px",
            boxShadow:
              "0 4px 15px rgba(0,0,0,0.2)"
          }}
        >

          {/* TITLE */}

          <div
            style={{
              textAlign: "center",
              marginBottom: "30px"
            }}
          >

            <h1
              style={{
                fontWeight: "bold"
              }}
            >
              Add New Project
            </h1>

            <p
              style={{
                color: "gray"
              }}
            >
              Create projects for developers
            </p>

          </div>

          {/* FORM */}

          <form onSubmit={addProject}>

            {/* TITLE */}

            <div className="mb-3">

              <label className="form-label">
                Project Title
              </label>

              <input
                type="text"
                className="form-control"
                placeholder="Enter project title"
                value={title}
                onChange={(e) =>
                  setTitle(e.target.value)
                }
                required
              />

            </div>

            {/* DESCRIPTION */}

            <div className="mb-3">

              <label className="form-label">
                Project Description
              </label>

              <textarea
                className="form-control"
                rows="4"
                placeholder="Enter project description"
                value={description}
                onChange={(e) =>
                  setDescription(e.target.value)
                }
                required
              />

            </div>

            {/* SKILLS */}

            <div className="mb-3">

              <label className="form-label">
                Skills Required
              </label>

              <input
                type="text"
                className="form-control"
                placeholder="Java, React, MySQL"
                value={skills}
                onChange={(e) =>
                  setSkills(e.target.value)
                }
                required
              />

            </div>

            {/* DEADLINE */}

            <div className="mb-4">

              <label className="form-label">
                Deadline
              </label>

              <input
                type="date"
                className="form-control"
                value={deadline}
                onChange={(e) =>
                  setDeadline(e.target.value)
                }
                required
              />

            </div>

            {/* BUTTON */}

            <button
              type="submit"
              className="btn btn-primary w-100"
            >
              Add Project
            </button>

          </form>
          <hr className="my-5" />

<h2>All Projects</h2>

{projects.map((project) => (

  <div
    key={project.id}
    className="card p-3 mt-3"
  >

    <h4>{project.title}</h4>

    <p>{project.description}</p>

    <button
      className="btn btn-danger"
      onClick={() =>
        deleteProject(project.id)
      }
    >
      Delete
    </button>

  </div>

))}

        </div>

      </div>

    </div>
  );
}

export default Admin;