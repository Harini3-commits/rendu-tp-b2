import express from "express";
import Redis from "ioredis";

const app = express();
const port = process.env.BACKEND_PORT || 3001;

const redisHost = process.env.REDIS_HOST || "cache";
const redisPort = process.env.REDIS_PORT || 6379;

const redis = new Redis({
  host: redisHost,
  port: redisPort
});

app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/tasks", async (req, res) => {
  const tasks = (await redis.lrange("tasks", 0, -1)) || [];
  res.json({ tasks });
});

app.post("/tasks", async (req, res) => {
  const { task } = req.body;
  if (!task) {
    return res.status(400).json({ error: "task is required" });
  }
  await redis.rpush("tasks", task);
  res.status(201).json({ message: "task added" });
});

app.listen(port, () => {
  console.log(`Backend listening on port ${port}`);
});