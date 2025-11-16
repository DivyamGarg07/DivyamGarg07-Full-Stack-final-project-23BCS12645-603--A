 import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import resultRoutes from "./routes/resultRoutes.js";
import questionRoutes from "./routes/questionRoutes.js";

const app = express(); // ✅ define app BEFORE using it
const PORT = 5001;

// ✅ Middleware
app.use(cors());
app.use(bodyParser.json());

// ✅ Routes
app.use("/api/questions", questionRoutes);
app.use("/api/results", resultRoutes);
// ✅ LOGIN ROUTE
app.post("/api/login", (req, res) => {
  try {
    const { username, password } = req.body;
    const usersPath = path.join(__dirname, "data", "users.json");
    const usersData = JSON.parse(fs.readFileSync(usersPath, "utf-8"));

    const user = usersData.find(
      (u) => u.username === username && u.password === password
    );

    if (!user) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    res.json({ success: true, username: user.username });
  } catch (err) {
    console.error("Error during login:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});


app.post("/api/results", (req, res) => {
  try {
    const { username, score, total, subject } = req.body;

    if (!username || score === undefined || !total || !subject) {
      return res.status(400).json({ error: "Invalid result data." });
    }

    const newResult = {
      username,
      subject,
      score,
      total,
      date: new Date().toLocaleString(), // 📅 saves readable local date & time
    };

    const existingData = fs.existsSync(resultsPath)
      ? JSON.parse(fs.readFileSync(resultsPath, "utf-8"))
      : [];

    existingData.push(newResult);
    fs.writeFileSync(resultsPath, JSON.stringify(existingData, null, 2));

    res.status(201).json({ message: "Result saved successfully!" });
  } catch (err) {
    console.error("Error saving result:", err);
    res.status(500).json({ error: "Failed to save result." });
  }
});





// ✅ Fix __dirname for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ✅ Paths to data files
const resultsPath = path.join(__dirname, "data", "results.json");

// ✅ POST: Save quiz results
app.post("/api/results", (req, res) => {
  try {
    const { username, score, total } = req.body;

    if (!username || score === undefined || !total) {
      return res.status(400).json({ error: "Invalid result data." });
    }

    const newResult = {
      username,
      score,
      total,
      date: new Date().toISOString(),
    };

    const existingData = fs.existsSync(resultsPath)
      ? JSON.parse(fs.readFileSync(resultsPath, "utf-8"))
      : [];

    existingData.push(newResult);
    fs.writeFileSync(resultsPath, JSON.stringify(existingData, null, 2));

    res.status(201).json({ message: "Result saved successfully!" });
  } catch (err) {
    console.error("Error saving result:", err);
    res.status(500).json({ error: "Failed to save result." });
  }
});

// ✅ GET: All stored results
app.get("/api/results", (req, res) => {
  try {
    const resultsData = fs.readFileSync(resultsPath, "utf-8");
    res.json(JSON.parse(resultsData));
  } catch (err) {
    console.error("Error reading results file:", err);
    res.status(500).json({ error: "Failed to load results." });
  }
});

// ✅ Start Server
app.listen(PORT, () => {
  console.log(`✅ Backend running at http://localhost:${PORT}`);
});
