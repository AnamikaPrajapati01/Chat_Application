import express from "express";
import isAuth from "../middlewares/isAuth.js";
import { upload } from "../middlewares/multer.js";
import { sendMessages, getMessages } from "../controllers/message.controller.js";



const messageRouter = express.Router();

messageRouter.post("/send/:receiver", isAuth, upload.single("profilePic"), sendMessages)
messageRouter.get("/get/:receiver", isAuth, getMessages)

export default messageRouter;