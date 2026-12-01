
import User from "./model.js";
import { redisClient } from "./redisClient.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"


export const Getallusers=async(req,res)=>{
    try{
        const users=await User.find();
        res.status(200).json(users);}
        catch(err){
            res.status(500).json(err);

    }
}


export const Createuser=async(req,res)=>{
    const newuser= new User(req.body);
    try{
        const saveduser= await newuser.save();
        res.status(200).json(saveduser);
    }catch(err){
        res.status(500).json(err);
    }}



export const Getuserbyid = async (req, res) => {
    let user;
    try { 
         user = await User.findById(req.params.id);
    } catch (err) {
        console.error("Failed to fetch user:", err);
        return res.status(500).json({ message: "Failed to fetch user" });
    }

    if (!user) {
        return res.status(404).json({ message: "user not found" });
    }

    if (redisClient.isReady) {
        try {
            await redisClient.set(`user:${req.params.id}`, JSON.stringify(user), {
                EX: 60
            });
        } catch (err) {
            console.error("Redis cache write failed; serving from MongoDB:", err);
        }
    }

    return res.status(200).json(user);
};



export const Updateuser=async(req,res)=>{
    let id;
    let updateuser

    try{
        //const {name,email,password}=req.body;
        id=req.params.id;
        console.log(id)
        updateuser = await User.findByIdAndUpdate(
            id,
            { $set: req.body },
            { new: true, runValidators: true }
        );
        if (!updateuser){
            return res.status(404).json({ message: "not found error" })
        }
        
        if (redisClient.isReady) {
            try {
                const cachedUser = await redisClient.get(`user:${id}`);
                if (cachedUser) {
                    await redisClient.set(`user:${id}`, JSON.stringify(updateuser), {
                        EX: 60
                    });
                }
            } catch (redisError) {
                console.error("Redis cache refresh failed:", redisError);
            }
        }
        return res.status(200).json(updateuser);
    }catch(err){
        return res.status(500).json({
            message:err.message
        })
    }}
export  const replaceUser= async(req,res)=>{
    let id
    let replaceuser
    try{
        id=req.params.id
        replaceuser= await User.findOneAndReplace({_id:id},req.body,{new:true})
       if (!replaceuser){
        return res.status(404).json({message:"id not valid"})
       }
       if(redisClient.isReady){
        try{
            const usersget=await redisClient.get(`users:${id}`)
            if(usersget){
                await redisClient.set(`user:${id}`,JSON.stringify(req.body),{
                    EX:60
                })
            }
        }catch(rediserror){
             console.error("Redis cache refresh failed:",rediserror);
        }
       }return res.status(200).json(replaceuser)

    }catch(err){
        return res.status(500).json({
            message:"internal sever error"
        })
    }
 }







export const loginuser=async (req,res)=>{
    const{email,password}=req.body
    
    let users
    try{
         users= await User.findOne({email:email})
         console.log(users.password)
         
        if(users){
         
                const valsidepass= await bcrypt.compare(password,users.password)
                

                if(!valsidepass){
                    return res.status(401).json({message:"bad request"})
                }


                const token=  jwt.sign({user:users.id,email:email},process.env.SECRET_KET,{expiresIn:"1h"})
                res.cookie(
                   "token",token,{
                    httpOnly:true,
                    secure:false,
                    maxAge:60*60*100


                   }
                ) 

                return res.status(200).json({message:"pass in",token:token})
            }
        

    }catch(err){
        return res.status(401).json({message:err.message})
    }


}




export const autnlogin=async(req,res)=>{
    return res.status(201).json({message:req.body.decoded})

}