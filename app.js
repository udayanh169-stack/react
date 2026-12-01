import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import router from './router.js';
import { redisClient } from './redisClient.js';
import cookieParser from 'cookie-parser';
dotenv.config();

const PORT=process.env.PORT || 3000;

const app=express();
app.use(express.json());
app.use(cookieParser())
app.use("/test",router);






redisClient.connect().then(()=>{
    console.log("Connected to Redis");
}   ).catch((err)=>{
    console.log("Redis connection error",err);
});
mongoose.connect(process.env.MONGO_URI).then(()=>{
    console.log("connected to database");
}).catch((err)=>{
    console.log(err);
}   )
app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`);
}   )




