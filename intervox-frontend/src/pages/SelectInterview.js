import { useNavigate } from "react-router-dom";

function SelectInterview() {
  const navigate = useNavigate();

  return (
    <div className="center-card">
      <h2 className="neon">Select Interview Type</h2>
      <button onClick={() => navigate("/hr")}>HR Interview</button>
      <button onClick={() => navigate("/technical")}>Technical Interview</button>
      <button onClick={() => navigate("/behavioral")}>Behavioral Interview</button>
    </div>
  );
}

export default SelectInterview;
