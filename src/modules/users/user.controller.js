import { Router } from "express";
import { getProfile, SignIn, SignUp } from "./user.service.js";
export const userRouter=Router();

userRouter.post("/signup",SignUp)
userRouter.post("/signin",SignIn)
userRouter.get("/profile/:_id",getProfile)

