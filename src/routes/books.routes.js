import express from "express";

import { createBook,deleteBook,getBooksByUser, updateBook } from "../controllers/books.controller.js";
import { validateCreateBook } from "../validators/books.validator.js"
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/books", authMiddleware ,validateCreateBook, createBook);
router.get("/books", authMiddleware,getBooksByUser);
router.put("/books/:id", authMiddleware, updateBook);
router.delete("/books/:id", authMiddleware , deleteBook);