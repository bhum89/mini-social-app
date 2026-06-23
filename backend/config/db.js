import mongoose from "mongoose";

async function connectDB() {
    try{
console.log(process.env.MONGO_URI);
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
    } catch(error){
        console.log(error.message);
    }
}
export default connectDB;
