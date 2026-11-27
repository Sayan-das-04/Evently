const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { getJson } = require("serpapi");

dotenv.config();

const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "*",
  }),
);

app.use(express.json());

const PORT = process.env.PORT || 5000;

// HOME ROUTE
app.get("/", (req, res) => {
  res.send("Evently API is running!");
});

// SEARCH EVENTS
app.get("/api/events", async (req, res) => {
  try {
    const query = req.query.q;
    const location = req.query.location || "Kolkata";

    if (!query || !query.trim()) {
      return res.status(400).json({
        success: false,
        message: "Search query is required.",
      });
    }

    if (!process.env.SERPAPI_KEY) {
      return res.status(500).json({
        success: false,
        message: "SerpApi key is not configured.",
      });
    }

    const results = await getJson({
      engine: "google_events",
      api_key: process.env.SERPAPI_KEY,
      q: `${query.trim()} in ${location.trim()}`,
      hl: "en",
      gl: "in",
    });

    if (results.error) {
      return res.status(502).json({
        success: false,
        message: results.error,
      });
    }

    res.json({
      success: true,
      events: results.events_results || [],
    });
  } catch (error) {
    console.error("Event search error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch events.",
    });
  }
});

// START SERVER
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Evently backend running on port ${PORT}`);
});
