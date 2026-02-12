import express from "express";

import { createBook,deleteBook,getBooksByUser, updateBook } from "../controllers/books.controller.js";
import { validateCreateBook } from "../validators/books.validator.js"
import { authMiddleware } from "../middlewares/auth.middleware.js";

const booksRouter = express.Router();

booksRouter.post("/books", authMiddleware ,validateCreateBook, createBook);
booksRouter.get("/books", authMiddleware,getBooksByUser);
booksRouter.put("/books/:id", authMiddleware,validateCreateBook,updateBook);
booksRouter.delete("/books/:id", authMiddleware , deleteBook);

export default booksRouter;