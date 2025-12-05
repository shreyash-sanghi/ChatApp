import express from "express";
import userRouter from "./user.route.js";
import messageRoute from "./message.route.js";
const router = express.Router();

router.use("/user",userRouter)
router.use("/message",messageRoute)

export default router;