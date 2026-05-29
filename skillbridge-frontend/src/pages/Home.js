import { useNavigate } from "react-router-dom";

function Home() {

  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center", marginTop: "150px" }}>
      <h1>Welcome To Project Portal</h1>

      <button onClick={() => navigate("/login")}>
        Login
      </button>

      <button
        onClick={() => navigate("/signup")}
        style={{ marginLeft: "20px" }}
      >
        Signup
      </button>
    </div>
  );
}

export default Home;