import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "50px", textAlign: "center" }}>
      <h1 className="neon">Welcome to IntervoX</h1>
      <h2 className="neon">THE INTERVIEW SIMULATOR APP </h2>

      <div className="cube">
        <div>I N T E R V O X</div>
      </div>

      <button onClick={() => navigate("/select")} style={{ marginTop: "40px" }}>
        Start Mock Interview
      </button>
    </div>
  );
}

export default Dashboard;
