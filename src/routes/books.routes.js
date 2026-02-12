import express from "express";

import { createBook,deleteBook,getBooksByUser, updateBook ,getBookById  } from "../controllers/books.controller.js";
import { validateCreateBook } from "../validators/books.validator.js"
import { authMiddleware } from "../middlewares/auth.middleware.js";

const booksRouter = express.Router();

booksRouter.post("/", authMiddleware ,validateCreateBook, createBook);
booksRouter.get("/", authMiddleware,getBooksByUser);
booksRouter.get("/", getBookById );
booksRouter.get("/:id", getBookById);
booksRouter.put("/:id", authMiddleware,validateCreateBook,updateBook);
booksRouter.delete("/:id", authMiddleware , deleteBook);

export default booksRouter;