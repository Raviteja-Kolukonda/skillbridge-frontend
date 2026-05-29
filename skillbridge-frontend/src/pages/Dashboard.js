import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Dashboard({ user }) {

  const [projects, setProjects] = useState([]);
  const [search, setSearch] = useState("");
  const [completion, setCompletion] = useState(0);

  useEffect(() => {

    fetchProjects();
    fetchCompletion();

  }, []);

  const fetchCompletion = async () => {

    try {

      const response = await axios.get(
        `http://localhost:8080/api/users/${user.id}/completion`
      );

      setCompletion(response.data);

    } catch (error) {

      console.log(error);

    }

  };

  const fetchProjects = async () => {

    try {

      const response = await axios.get(
        "http://localhost:8080/api/projects"
      );

      setProjects(response.data);

    } catch (error) {

      console.log(error);

    }

  };

  return (

    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(to right, #667eea, #764ba2)",
        padding: "30px"
      }}
    >

      <div
        className="container bg-light p-4 rounded shadow"
      >

        <h1
          className="text-center mb-5"
        >
          🚀 Available Projects
        </h1>
        <div
  className="card mb-4 shadow-sm"
>
  <div className="card-body">

    <h5>
      👤 Profile Completion
    </h5>

    <div className="progress mt-3">

      <div
        className="progress-bar bg-success"
        role="progressbar"
        style={{
          width: `${completion}%`
        }}
      >
        {completion}%
      </div>

    </div>

  </div>
</div>
        <div className="mb-4">

  <input
    type="text"
    className="form-control"
    placeholder="Search Projects..."
    value={search}
    onChange={(e) =>
      setSearch(e.target.value)
    }
  />

</div>

        <div className="row">

          {projects
  .filter((project) =>
  project.title.toLowerCase().includes(search.toLowerCase()) ||
  project.requiredSkills.toLowerCase().includes(search.toLowerCase())
)
  .map((project) => (

  <div
    className="col-md-4 mb-4"
    key={project.id}
  >

             <div
  className="card h-100 border-0"
  style={{
    borderRadius: "15px",
    boxShadow:
      "0 8px 20px rgba(0,0,0,0.1)",
    transition: "0.3s"
  }}
>
                <div className="card-body">

                  <h4 className="fw-bold">
  🚀 {project.title}
</h4>

                  <p>
                    {project.description}
                  </p>

                  <p>
                    <strong>🛠 Required Skills:</strong>
                  {project.requiredSkills}
                  </p>
                  <p>
  <strong>
    📅 Deadline:
  </strong>{" "}
  {project.deadline || "No Deadline"}
</p>

                  <Link
                    to={`/project/${project.id}`}
                    className="btn btn-primary w-100"
                  >
                    View Details
                  </Link>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default Dashboard;