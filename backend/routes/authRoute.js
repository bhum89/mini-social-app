import express from "express";
import User from "../models/User.js";
const router = express.Router();

router.post('/signup',async (req,res)=>{
    const {name,email,password}=req.body;
    if(!name || !email || !password){
   return res.json({
      message:"All fields required"
   })};
    const existingUser= await User.findOne({email});
    if(!existingUser){
    await User.create({
        name,
        email,
        password,
       });

 res.json({
    message: "User Created Successfully"});
 }
 else{
    res.json({message:"User already Exist"});
 }
});



router.post('/login',async(req,res)=>{
    const {email,password}=req.body;
    const user=await User.findOne({email });
    if(!user){
        res.json({message:"User not Found"});
    }
    else if(user.password!==password){
        res.json({message:"invalid Password"});
    }
    else{
    res.json({
        message:"Login successfully"
    });
}

} )
export default router;