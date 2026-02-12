console.log("🌈 Hello ");

import express from "express";
import { pool } from "./config/db.js";
import booksRouter from "./routes/books.routes.js";
import usersRouter from "./routes/users.routes.js";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./swagger.js";


const app = express();
const port = process.env.PORT || 4000;

app.use(express.json());
app.use("/auth", usersRouter);
app.use("/books", booksRouter);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));


app.get("/",(req, res) => {
  res.json({message: "Book Collection API is running"})
});

app.get("/test-db", async (req,res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.status(200).json({
      success: true,
      time: result.rows[0].now,
    });
  } catch (error) {
      res.status(500).json({
        success: false,
        message: "Database connection failed"
      });
  }
});

app.get("/test", (req, res) => {
  res.send("Server works");
});

app.listen(port,() => {
  console.log(`Server running on port ${port}`);
});