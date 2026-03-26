import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "20px" }}>
      <h1>PM Simulator</h1>

      <h2>Project: AI Product Launch</h2>
      <p>Day: 1</p>

      <h3>Agent Messages:</h3>
      <ul>
        <li>👨‍💻 Developer: Facing API issues</li>
        <li>🧪 QA: Found critical bugs</li>
        <li>👔 Client: Wants early demo</li>
      </ul>

      <button onClick={() => navigate("/scenario")}>
        Start Simulation
      </button>
    </div>
  );
};

export default Dashboard;