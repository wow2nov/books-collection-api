import express from "express";

import { createBook,deleteBook,getBooksByUser, updateBook ,getBookById  } from "../controllers/books.controller.js";
import { validateCreateBook } from "../validators/books.validator.js"
import { authMiddleware } from "../middlewares/auth.middleware.js";

const booksRouter = express.Router();

/**
 * @swagger
 * /books:
 *   post:
 *     summary: เพิ่มหนังสือ
 *     tags: [Books]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - author
 *             properties:
 *               title:
 *                 type: string
 *                 example: Clean Code
 *               author:
 *                 type: string
 *                 example: Robert C. Martin
 *               category:
 *                 type: string
 *                 example: Programming
 *     responses:
 *       201:
 *         description: เพิ่มหนังสือสำเร็จ
 *       401:
 *         description: Unauthorized
 */
booksRouter.post("/", authMiddleware ,validateCreateBook, createBook);

/**
 * @swagger
 * /books:
 *   get:
 *     summary: ดูหนังสือทั้งหมดของผู้ใช้
 *     tags: [Books]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: สำเร็จ
 *       401:
 *         description: Unauthorized
 */
booksRouter.get("/", authMiddleware, getBooksByUser);

/**
 * @swagger
 * /books/{id}:
 *   get:
 *     summary: ดูหนังสือรายเล่มของผู้ใช้
 *     tags: [Books]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: สำเร็จ
 *       404:
 *         description: ไม่พบข้อมูล
 */
booksRouter.get("/:id", authMiddleware, getBookById);

/**
 * @swagger
 * /books/{id}:
 *   put:
 *     summary: แก้ไขข้อมูลหนังสือ
 *     tags: [Books]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               author:
 *                 type: string
 *               category:
 *                 type: string
 *     responses:
 *       200:
 *         description: แก้ไขสำเร็จ
 */
booksRouter.put("/:id", authMiddleware,validateCreateBook,updateBook);

/**
 * @swagger
 * /books/{id}:
 *   delete:
 *     summary: ลบหนังสือ
 *     tags: [Books]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: ลบสำเร็จ
 */
booksRouter.delete("/:id", authMiddleware , deleteBook);

export default booksRouter;