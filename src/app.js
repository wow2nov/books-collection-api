import express from "express";

const app = express();
const post = 4000;

app.use(express.json());

app.get("/",(req, res) => {
  res.json({message: "Book Collection API is running"})
});

app.listen(post,() => {
  console.log(`Server running on port ${post}`);
});