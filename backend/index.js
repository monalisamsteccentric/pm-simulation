const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const supabase = require("./supabaseClient");

// ✅ Health route
app.get("/health", (req, res) => {
  res.json({ status: "OK", message: "Server is running 🚀" });
});

// ✅ Test DB
app.get("/test-db", async (req, res) => {
  const { data, error } = await supabase
    .from("users")
    .select("*");

  if (error) {
    console.error("DB Error:", error);
    return res.status(500).json({ error: error.message });
  }

  res.json(data);
});

// ✅ START SIMULATION (FIXED)
app.get("/start-simulation", async (req, res) => {
  try {
    console.log("Calling n8n webhook...");

    const response = await fetch("http://localhost:5678/webhook/start-simulation", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({})
    });

    // ❗ Check if response is OK
    if (!response.ok) {
      const text = await response.text();
      console.error("Webhook Error:", text);

      return res.status(500).json({
        error: "Webhook failed",
        details: text
      });
    }

    const data = await response.json();

    console.log("Webhook Success:", data);

    // ✅ Ensure correct format for frontend
    res.json({
      scenario: data.scenario || data?.data?.scenario || "No scenario generated"
    });

  } catch (error) {
    console.error("Server Error:", error);

    res.status(500).json({
      error: "Something went wrong",
      message: error.message
    });
  }
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});