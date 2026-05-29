import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function ProjectDetails() {

  const { id } = useParams();

  const [project, setProject] = useState(null);
  const [matchData, setMatchData] = useState(null);
  const [alreadyApplied, setAlreadyApplied] = useState(false);

  useEffect(() => {

    fetchProject();
    fetchMatchScore();
    checkApplication();

  }, []);

  const fetchProject = async () => {

    try {

      const response = await axios.get(
        `http://localhost:8080/api/projects/${id}`
      );

      setProject(response.data);

    } catch (error) {

      console.log(error);

    }
  };

  const fetchMatchScore = async () => {

    try {

      const currentUser = JSON.parse(
        sessionStorage.getItem("user")
      );

      const response = await axios.get(
        `http://localhost:8080/api/projects/match/${currentUser.id}/${id}`
      );

      setMatchData(response.data);

    } catch (error) {

      console.log(error);

    }
  };

  const checkApplication = async () => {

    try {

      const currentUser = JSON.parse(
        sessionStorage.getItem("user")
      );

      const response = await axios.get(
        `http://localhost:8080/api/applications/user/${currentUser.id}`
      );

      const applied = response.data.some(
        app => app.projectId === Number(id)
      );

      setAlreadyApplied(applied);

    } catch (error) {

      console.log(error);

    }
  };

  const applyProject = async () => {

    try {

      const currentUser = JSON.parse(
        sessionStorage.getItem("user")
      );

      await axios.post(
        "http://localhost:8080/api/applications",
        {
          userId: currentUser.id,
          projectId: project.id
        }
      );

      alert("Applied Successfully");

      setAlreadyApplied(true);

    } catch (error) {

      alert("You have already applied for this project");

    }
  };

  if (!project) {

    return <h1>Loading...</h1>;

  }

  return (

    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(to right, #667eea, #764ba2)",
        padding: "50px"
      }}
    >

      <div className="card p-5 shadow">

        <h1>{project.title}</h1>

        <p>{project.description}</p>

        <h5>Skills Required</h5>

        <p>{project.requiredSkills}</p>

        <h5>Deadline</h5>

        <p>
          {project.deadline || "No Deadline"}
        </p>

        {matchData && (

          <div className="alert alert-info">

            <h5>
              Match Score: {matchData.matchScore}%
            </h5>

            <h6>Missing Skills:</h6>

            <ul>

              {matchData.missingSkills.map(
                (skill, index) => (

                  <li key={index}>
                    {skill}
                  </li>

                )
              )}

            </ul>

          </div>

        )}

        <button
          className={
            alreadyApplied
              ? "btn btn-secondary"
              : "btn btn-success"
          }
          onClick={applyProject}
          disabled={alreadyApplied}
        >
          {
            alreadyApplied
              ? "Already Applied ✓"
              : "Apply Now"
          }
        </button>

      </div>

    </div>

  );
}

export default ProjectDetails;