import express from "express";

import { createBook,getBooksByUser } from "../controllers/books.controller.js";
import { validateCreateBook } from "../validators/books.validator.js"

const router = express.Router();

router.post("/books", validateCreateBook, createBook);
router.get("/books", getBooksByUser);

export default router;
