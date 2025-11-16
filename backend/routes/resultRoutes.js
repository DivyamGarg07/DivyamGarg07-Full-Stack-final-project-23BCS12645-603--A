 import express from "express";
import fs from "fs";

const router = express.Router();
const filePath = "./results.json";

router.get("/", (req, res) => {
  if (!fs.existsSync(filePath)) return res.json([]);
  const data = fs.readFileSync(filePath);
  res.json(JSON.parse(data || "[]"));
});

router.post("/", (req, res) => {
  const { score, total } = req.body;
  let results = [];
  if (fs.existsSync(filePath)) {
    results = JSON.parse(fs.readFileSync(filePath) || "[]");
  }
  results.push({ score, total });
  fs.writeFileSync(filePath, JSON.stringify(results, null, 2));
  res.json({ message: "Result saved" });
});

export default router;
