import joi from "joi";
import { redisClient } from "./redisClient.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"

const joiSchema = joi.object({
    name: joi.string().required().min(3).max(10).messages({
        "string.empty": "Name is required",
        "string.min": "Name must be at least 3 characters",
        "string.max": "Name must be at most 10 characters"
    }),
    email: joi.string().required().email().messages({
        "string.empty": "Email is required",
        "string.email": "Email is not valid"
    }),
    password: joi.string().required().min(6).max(10).messages({
        "string.empty": "Password is required",
        "string.min": "Password must be at least 6 characters",
        "string.max": "Password must be at most 10 characters"
    })
});

export const validateUser = (req, res, next) => {
    const { error } = joiSchema.validate(req.body, { abortEarly: false });
    if (error) {
        return res.status(400).json({ errors: error.details });
    }
    next();
};


export const cacheMiddleware = async (req, res, next) => {
    const { id } = req.params;

    if (redisClient.isReady) {
        try {
            const cachedUser = await redisClient.get(`user:${id}`);
            if (cachedUser) {
                try {
                    return res.status(200).json(JSON.parse(cachedUser));
                } catch (err) {
                    console.error("Invalid cached user data; falling back to MongoDB:", err);
                }
            }
        } catch (err) {
            console.error("Redis cache read failed; falling back to MongoDB:", err);
        }
    }

    return next();
};

export const hashPassword = async (req, res, next) => {
    if (typeof req.body.password !== "string") {
        return next();
    }

    try {
        req.body.password = await bcrypt.hash(req.body.password, 10);
        return next();
    } catch (err) {
        return next(err);
    }
};







export const authmidddleware=(req,res,next)=>{
    const {token}=req.cookies;
    if(!token){
        return res.status(404).json({message:"not having acces"})
    }
    try{
        const decoded=jwt.verify(token,process.env.SECRET_KET)
        if(!decoded){
            return res.status(404).json({message:"not having access in token or token expired"})
        }
        req.body.decoded=decoded
        next()}
        catch(err){
            return res.status(500).json({message:"internal server eeror"})
        }



    }


     

