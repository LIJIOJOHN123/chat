
import express from "express";
import { register,login,refreshtoken,logout } from "../controllers/auth.js";

const router = express.Router()
router.route("/register").post(register)
router.route("/login").post(login)
router.route("/logout").post(logout)
router.route("/refreshtoken").post(refreshtoken)

export default router