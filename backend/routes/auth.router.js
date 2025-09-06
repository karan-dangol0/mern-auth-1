import express from "express";
import { register, login, logout } from "../controllers/auth.controller.js";
import { loginValidation, registerValidation } from "../middlewares/auth.validation.js";

const authRouter = express.Router();

authRouter.post("/register",registerValidation, register);
authRouter.post("/login",loginValidation, login);
authRouter.post("/logout", logout);

export default authRouter;