import { Router } from "express";
import { createPoll } from "../controller/poll.controller.js";
import { auth } from "../middleware/loginAuth.js"
const router = Router();

router.route("/createPoll").post(auth, createPoll);


export default router;