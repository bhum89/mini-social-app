import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoute from "./routes/authRoute.js"
import pathRoutes from "./routes/pathRoutes.js"



dotenv.config();
const app=express();
app.use(express.json());
app.use(cors());
connectDB();

const PORT=8080;
app.get('/',(req,res)=>{
    res.json("HEllo World");
})

app.use('/api/auth',authRoute);
app.use('/api/post',pathRoutes);
app.listen(PORT,()=>{
   console.log( `Server is Runnning on ${PORT}`);
}
);
