import { Router } from "express";
import { getVoteResults, voting } from "../controller/vote.controller.js";
import { auth } from "../middleware/loginAuth.js"

const router = Router();

router.route("/votingRegister").post(auth, voting)
router.get("/:pollId/results", getVoteResults);
export default router;