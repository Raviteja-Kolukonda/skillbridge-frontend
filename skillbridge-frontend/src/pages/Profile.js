import React, { useState, useEffect } from "react";
import axios from "axios";

function Profile() {

  // GET USER FROM SESSION STORAGE
  const storedUser =
    JSON.parse(sessionStorage.getItem("user"));
    const [completion, setCompletion] = useState(0);

  const [user, setUser] = useState({
  id: storedUser?.id || "",
  name: storedUser?.name || "",
  email: storedUser?.email || "",
  bio: storedUser?.bio || "",
  skills: storedUser?.skills || "",
  profilePhoto: storedUser?.profilePhoto || "",

  college: storedUser?.college || "",
  githubUrl: storedUser?.githubUrl || "",
  linkedinUrl: storedUser?.linkedinUrl || "",
  resumeUrl: storedUser?.resumeUrl || "",
companyName: storedUser?.companyName || ""
});

  const [editing, setEditing] =
    useState(false);
    useEffect(() => {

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

  // IMAGE UPLOAD
  const handleImageChange = (e) => {

    const file = e.target.files[0];

    if (file) {

      const reader = new FileReader();

      reader.onloadend = () => {

        setUser({
          ...user,
          profilePhoto: reader.result
        });
      };

      reader.readAsDataURL(file);
    }
  };

  // SAVE PROFILE
  const handleSave = async () => {

    try {

      const response = await axios.put(
  `http://localhost:8080/api/users/${user.id}`,
  user
);

      // SAVE UPDATED USER
      sessionStorage.setItem(
        "user",
        JSON.stringify(response.data)
      );

      setUser(response.data);

      setEditing(false);

      alert("✅ Profile Updated Successfully");

    } catch (error) {

      console.log(error);

      alert("❌ Update Failed");
    }
  };

  // LOGOUT
  const handleLogout = () => {

    sessionStorage.removeItem("user");

    window.location.href = "/login";
  };

  return (

    <div
  className="container"
  style={{
    maxWidth: "900px",
    margin: "auto"
  }}
>

      <div
        className="card shadow-lg border-0"
        style={{
          borderRadius: "20px",
          overflow: "hidden"
        }}
      >

        {/* TOP BACKGROUND */}

        <div
          style={{
            height: "180px",
            background:
              "linear-gradient(to right, #667eea, #764ba2)"
          }}
        ></div>

        {/* PROFILE CONTENT */}

        <div className="text-center p-4">

          {/* PROFILE IMAGE */}

          <div
  style={{
    marginTop: "-90px",
    position: "relative"
  }}
>

            {user.profilePhoto ? (

              <img
                src={user.profilePhoto}
                alt="profile"
                style={{
                  width: "170px",
                  height: "170px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: "6px solid white",
                  boxShadow:
                    "0px 4px 20px rgba(0,0,0,0.2)"
                }}
              />

            ) : (

              <div
                style={{
                  width: "170px",
                  height: "170px",
                  borderRadius: "50%",
                  backgroundColor: "#d3d3d3",
                  margin: "auto",
                  border: "6px solid white"
                }}
              ></div>

            )}

          </div>
          <h2
  className="mt-3"
  style={{
    fontWeight: "700"
  }}
>
  {user.name || "User"}
</h2>

<p
  style={{
    color: "#666",
    marginBottom: "25px"
  }}
>
  {user.email}
</p>

          {/* IMAGE INPUT */}

          {editing && (

            <div className="mt-3">
             <label
  className="fw-bold d-block text-start mb-2"
>
  Profile Photo
</label>

              <input
                type="file"
                accept="image/*"
                className="form-control shadow-sm"
                onChange={handleImageChange}
              />

            </div>
          )}
<h4
  className="mt-4 mb-3"
  style={{
    color: "#667eea",
    fontWeight: "bold"
  }}
>
  👤 Personal Information
</h4>
         {/* Name */}
<label
  className="fw-bold d-block text-start mb-2"
>
  Name
</label>

<input
  type="text"
  className="form-control mb-3 shadow-sm"
  style={{
    borderRadius: "10px"
  }}
  placeholder="Enter Your Name"
  value={user.name}
  onChange={(e) =>
    setUser({
      ...user,
      name: e.target.value
    })
  }
/>

{/* Email */}
<label
  className="fw-bold d-block text-start mb-2"
>
  Email
</label>

<input
  type="email"
  className="form-control mb-3 shadow-sm"
  style={{
    borderRadius: "10px"
  }}
  placeholder="Enter Your Email"
  value={user.email}
  onChange={(e) =>
    setUser({
      ...user,
      email: e.target.value
    })
  }
/>
{/* Bio */}
<label
  className="fw-bold d-block text-start mb-2"
>
  Bio
</label>

<textarea
  className="form-control mb-3 shadow-sm"
  style={{
    borderRadius: "10px"
  }}
  rows="3"
  placeholder="Tell us about yourself"
  value={user.bio}
  onChange={(e) =>
    setUser({
      ...user,
      bio: e.target.value
    })
  }
/>
<h4
  className="mt-5 mb-3"
  style={{
    color: "#667eea",
    fontWeight: "bold"
  }}
>
  💻 Technical Information
</h4>
{/* Skills */}
<label
  className="fw-bold d-block text-start mb-2"
>
  Skills
</label>

<input
  type="text"
  className="form-control mb-3 shadow-sm"
  style={{
    borderRadius: "10px"
  }}
  placeholder="Java, React, Spring Boot"
  value={user.skills}
  onChange={(e) =>
    setUser({
      ...user,
      skills: e.target.value
    })
  }
/>

{/* College */}
<label
  className="fw-bold d-block text-start mb-2"
>
  College
</label>

<input
  type="text"
  className="form-control mb-3 shadow-sm"
  style={{
    borderRadius: "10px"
  }}
  placeholder="Enter College Name"
  value={user.college}
  onChange={(e) =>
    setUser({
      ...user,
      college: e.target.value
    })
  }
/>

{/* GitHub */}
<h4
  className="mt-5 mb-3"
  style={{
    color: "#667eea",
    fontWeight: "bold"
  }}
>
  🔗 Professional Links
</h4>
<label
  className="fw-bold d-block text-start mb-2"
>
  GitHub URL
</label>

<input
  type="text"
  className="form-control mb-3 shadow-sm"
  style={{
    borderRadius: "10px"
  }}
  placeholder="https://github.com/username"
  value={user.githubUrl}
  onChange={(e) =>
    setUser({
      ...user,
      githubUrl: e.target.value
    })
  }
/>

{/* LinkedIn */}
<label
  className="fw-bold d-block text-start mb-2"
>
  LinkedIn URL
</label>

<input
  type="text"
  className="form-control mb-3 shadow-sm"
  style={{
    borderRadius: "10px"
  }}
  placeholder="https://linkedin.com/in/username"
  value={user.linkedinUrl}
  onChange={(e) =>
    setUser({
      ...user,
      linkedinUrl: e.target.value
    })
  }
/>

{/* Resume */}
<label
  className="fw-bold d-block text-start mb-2"
>
  Resume URL
</label>

<input
  type="text"
  className="form-control mb-3 shadow-sm"
  style={{
    borderRadius: "10px"
  }}
  placeholder="https://drive.google.com/..."
  value={user.resumeUrl}
  onChange={(e) =>
    setUser({
      ...user,
      resumeUrl: e.target.value
    })
  }
/>
          {/* BUTTONS */}

          <div className="mt-4">

            {!editing ? (

              <button
               className="btn btn-primary btn-lg me-3"
                onClick={() => setEditing(true)}
              >
                Edit Profile
              </button>

            ) : (

              <button
               className="btn btn-success btn-lg me-3"
                onClick={handleSave}
              >
                Save Profile
              </button>

            )}

            <button
              className="btn btn-danger btn-lg"
              onClick={handleLogout}
            >
              Logout
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Profile;