import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const Scenario = () => {
  const navigate = useNavigate();
  const [scenario, setScenario] = useState<string>("Loading scenario...");
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchScenario = async () => {
      try {
        const res = await fetch("http://localhost:5000/start-simulation"); // adjust if needed
        const data = await res.json();

        // handle both possible backend formats
        const scenarioText = data.scenario || data?.data?.scenario;

        setScenario(scenarioText || "No scenario received");
      } catch (error) {
        console.error(error);
        setScenario("Failed to load scenario");
      } finally {
        setLoading(false);
      }
    };

    fetchScenario();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Scenario</h2>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <p>{scenario}</p>
      )}

      <button 
        onClick={() => navigate("/decision")}
        disabled={loading}
        style={{ marginTop: "20px" }}
      >
        Make Decision
      </button>
    </div>
  );
};

export default Scenario;