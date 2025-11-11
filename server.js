// server.js
const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");
const cors = require("cors");
const morgan = require("morgan");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(morgan("dev"));
app.use(cors());
app.use(bodyParser.json());

// Serve static frontend
app.use(express.static(path.join(__dirname, "public")));

// --- API 1: Simple JSON ---
app.get("/api/universities", (req, res) => {
  res.json([
    {
      id: "uni1",
      name: "Astor Private University",
      location: "City A, State X",
      overview:
        "Astor Private University is focused on engineering and management excellence with industry tie-ups.",
    },
    {
      id: "uni2",
      name: "Benton Institute of Technology",
      location: "City B, State Y",
      overview:
        "Benton Institute of Technology offers top programs in design and technology with a creative campus environment.",
    },
  ]);
});

// --- API 2: Nested JSON ---
app.get("/api/fees/:univId", (req, res) => {
  const fees = require("./data/fees.json");
  const id = req.params.univId;
  if (fees[id]) return res.json(fees[id]);
  res.status(404).json({ error: "University not found" });
});

// Default route -> Landing 1
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "lp1.html"));
});

app.listen(PORT, () =>
  console.log(`✅ Server running at http://localhost:${PORT}`)
);
