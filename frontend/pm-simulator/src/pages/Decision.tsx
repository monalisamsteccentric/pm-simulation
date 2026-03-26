import { useNavigate } from "react-router-dom";

const Decision = () => {
  const navigate = useNavigate();

  const handleDecision = (decision: string) => {
    console.log("Selected:", decision);
    navigate("/result");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Choose Your Decision</h2>

      <button onClick={() => handleDecision("delay")}>
        Delay Release
      </button>

      <button onClick={() => handleDecision("prioritize")}>
        Ask Developer to Prioritize
      </button>

      <button onClick={() => handleDecision("inform")}>
        Inform Client
      </button>

      <button onClick={() => handleDecision("reduce")}>
        Reduce Scope
      </button>
    </div>
  );
};

export default Decision;