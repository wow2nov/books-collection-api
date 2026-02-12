import express from "express";
import { createUser, loginUser, logoutUser } from "../controllers/users.controller.js";
import { validateCreateUser , validateLogin } from "../validators/users.validator.js";

const usersRouter = express.Router();
/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: สมัครสมาชิก
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Supaporn
 *               email:
 *                 type: string
 *                 example: user@example.com
 *               password:
 *                 type: string
 *                 example: 123456
 *     responses:
 *       201:
 *         description: สมัครสมาชิกสำเร็จ
 */
usersRouter.post("/register", validateCreateUser, createUser);

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: เข้าสู่ระบบ
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 example: user@example.com
 *               password:
 *                 type: string
 *                 example: 123456
 *     responses:
 *       200:
 *         description: เข้าสู่ระบบสำเร็จ
 */
usersRouter.post("/login", validateLogin, loginUser);

/**
 * @swagger
 * /auth/logout:
 *   post:
 *     summary: ออกจากระบบ
 *     tags: [Auth]
 *     responses:
 *       200:
 *         description: ออกจากระบบสำเร็จ
 */
usersRouter.post("/logout", logoutUser);

export default usersRouter;
