import express from "express";
import { Getallusers,Createuser,Getuserbyid ,Updateuser,replaceUser,loginuser,autnlogin} from "./controller.js";
import { validateUser, cacheMiddleware, hashPassword,authmidddleware } from "./middleware.js";

const router=express.Router();

router.get("/users",Getallusers)
router.get("/users/:id",cacheMiddleware,Getuserbyid)
router.post("/users", validateUser, hashPassword, Createuser)
router.patch("/users/:id", hashPassword, Updateuser)
router.put("/users/:id", hashPassword, replaceUser)
router.post("/users/login",loginuser)
router.get("/users/login/log",authmidddleware,autnlogin)
export default router;