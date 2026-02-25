import express from "express";
import { getCurrentUser } from "../controllers/user.controllers.js";
import isAuth from "../middlewares/isAuth.js";
import { editProfile } from "../controllers/user.controllers.js";
import { upload } from "../middlewares/multer.js";
import { getOtherUsers } from "../controllers/user.controllers.js";

const userRouter = express.Router();

userRouter.get("/current", isAuth, getCurrentUser)
userRouter.get("/others", isAuth, getOtherUsers) // For fetching other user's profile without authentication")
userRouter.put("/profile", isAuth, upload.single("profilePic"), editProfile)

export default userRouter;