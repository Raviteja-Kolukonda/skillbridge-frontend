import React, { useEffect, useState } from "react";
import axios from "axios";

function MyApplications() {

  const [applications, setApplications] = useState([]);
  const [projectMap, setProjectMap] = useState({});

  const user = JSON.parse(
    sessionStorage.getItem("user")
  );

  useEffect(() => {

  fetchApplications();

}, []);
const fetchApplications = async () => {

  try {

    const response = await axios.get(
      `http://localhost:8080/api/applications/user/${user.id}`
    );

    setApplications(response.data);

    const projects = {};

    for (const app of response.data) {

      const projectResponse = await axios.get(
        `http://localhost:8080/api/projects/${app.projectId}`
      );

      projects[app.projectId] =
        projectResponse.data;
    }

    setProjectMap(projects);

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
        padding: "40px"
      }}
    >

      <div
        className="container"
        style={{
          background: "white",
          borderRadius: "20px",
          padding: "40px",
          boxShadow:
            "0 10px 25px rgba(0,0,0,0.2)"
        }}
      >

        <h1
          className="text-center mb-5"
          style={{
            fontWeight: "bold"
          }}
        >
          📋 My Applications
        </h1>

        <div className="alert alert-primary text-center mb-4">
  <strong>Total Applications:</strong>{" "}
  {applications.length}
</div>

       <div className="row justify-content-center">
          {applications.length > 0 ? (

            applications.map((app) => (

             <div
  className="col-md-6 col-lg-4 mb-4"
  key={app.id}
>

                <div
  style={{
    background: "#f8f9fa",
    borderRadius: "20px",
    padding: "25px",
    boxShadow:
      "0 8px 20px rgba(0,0,0,0.12)",
    height: "100%",
    transition: "0.3s"
  }}
>

                 <h3
  style={{
    color: "#667eea",
    fontWeight: "700",
    marginBottom: "15px"
  }}
>
  🚀 {projectMap[app.projectId]?.title || "Project"}
</h3>

                  <p
                    style={{
                      color: "#555"
                    }}
                  >
                    {
  projectMap[app.projectId]?.description
  || "No Description"
}
                  </p>

                  <div
                    style={{
                      marginTop: "15px"
                    }}
                  >

                    <strong>
  🛠 Skills Required:
</strong>
                    <p>
                      {
  projectMap[app.projectId]?.requiredSkills
  || "No Skills"
}
                    </p>

                  </div>

                  <div>

                    <strong>
  📅 Deadline:
</strong>
                    <p>
                      {
  projectMap[app.projectId]?.deadline
  || "No Deadline"
}
                    </p>

                  </div>

                  <div
                    style={{
                      marginTop: "20px"
                    }}
                  >

                    <strong>
  📌 Status:
</strong>

                  <span
  className={
    app.status === "ACCEPTED"
      ? "badge bg-success"
      : app.status === "REJECTED"
      ? "badge bg-danger"
      : "badge bg-warning text-dark"
  }
  style={{
    fontSize: "14px",
    padding: "8px 12px",
    marginLeft: "10px"
  }}
>
  {app.status}
</span>
                  </div>

                </div>

              </div>

            ))

          ) : (

            <h4
              className="text-center"
              style={{
                color: "#666"
              }}
            >
              No Applications Found
            </h4>

          )}

        </div>

      </div>

    </div>

  );
}

export default MyApplications;