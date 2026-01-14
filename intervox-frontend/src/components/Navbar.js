import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <h2 className="link" onClick={() => navigate("/dashboard")}>IntervoX</h2>
      <button onClick={() => navigate("/")}>Logout</button>
    </nav> 
  );
}

export default Navbar;

