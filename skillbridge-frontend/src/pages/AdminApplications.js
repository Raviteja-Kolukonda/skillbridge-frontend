import React, { useEffect, useState } from "react";
import axios from "axios";

function AdminApplications() {

  const [applications, setApplications] = useState([]);

  useEffect(() => {

    fetchApplications();

  }, []);

  const fetchApplications = async () => {

    try {

      const response = await axios.get(
        "http://localhost:8080/api/applications"
      );

      setApplications(response.data);

    } catch (error) {

      console.log(error);

    }
  };
const updateStatus = async (
  applicationId,
  status
) => {

  try {

    await axios.put(
      `http://localhost:8080/api/applications/${applicationId}/${status}`
    );

    fetchApplications();

  } catch (error) {

    console.log(error);

    alert("Failed To Update Status");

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
        className="container bg-white p-4 rounded shadow"
      >

        <h1 className="mb-4">
          📋 Applications Received
        </h1>

        {applications.length === 0 ? (

          <h4>No Applications Found</h4>

        ) : (

          applications.map((app) => (

    <div
      key={app.id}
      className="card p-3 mb-3"
    >
              <h5>
                Application ID: {app.id}
              </h5>

              <p>
                User ID: {app.userId}
              </p>

              <p>
                Project ID: {app.projectId}
              </p>

              <p>
                Status:
                {" "}
                <strong>
                  {app.status}
                </strong>
              </p>
              <div className="mt-3">

  <button
    className="btn btn-success me-2"
    onClick={() =>
      updateStatus(app.id, "ACCEPTED")
    }
  >
    Accept
  </button>

  <button
    className="btn btn-danger"
    onClick={() =>
      updateStatus(app.id, "REJECTED")
    }
  >
    Reject
  </button>

</div>
              
              

            </div>
            


))
        )}
        

      </div>

    </div>

  );
}

export default AdminApplications;