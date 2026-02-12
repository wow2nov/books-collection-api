import express from "express";
import { createUser, loginUser, logoutUser } from "../controllers/users.controller.js";
import { validateCreateUser , validateLogin } from "../validators/users.validator.js";

const usersRouter = express.Router();

usersRouter.post("/register", validateCreateUser, createUser);
usersRouter.post("/login", validateLogin, loginUser);
usersRouter.post("/logout", logoutUser);

export default usersRouter;
