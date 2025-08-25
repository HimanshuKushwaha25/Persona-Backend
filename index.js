import express from "express";
import dotenv from "dotenv";
import fs from "fs";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3000;
const users = JSON.parse(fs.readFileSync("./data/users.json", "utf-8"));

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: "GET,POST,PUT,DELETE",
    credentials: true,
  })
);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/api/users", (req, res) => {
  res.json(users); // send the dummy users
});

app.listen(PORT, () => {
  console.log(`Server is running at ${PORT}`);
});
