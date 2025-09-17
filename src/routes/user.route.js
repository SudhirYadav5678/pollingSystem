import { Router } from "express";
import { logInUser, registerUser } from "../controller/user.controller.js";

const router = Router();

router.route("/userRegister").post(registerUser);
router.route("/userLogin").post(logInUser)

export default router;