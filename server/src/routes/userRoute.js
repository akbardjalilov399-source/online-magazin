
import { Router } from "express";

import { Signup } from "../auth/signup.js";
import { Login } from "../auth/login.js";

import { getUsersCount } from "../controllers/userController.js";

import { verifyToken, isAdmin } from "../middlewares/authMiddleware.js";

const router = Router();

router.post("/signup", Signup);
router.post("/login", Login);

router.get("/users/count", verifyToken, isAdmin, getUsersCount);

export default router;
