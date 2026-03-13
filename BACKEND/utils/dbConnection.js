import mongoose from "mongoose";

export const connectionDB = async()=>{
    try {
        await mongoose.connect(process.env.MONGODB_URL)
        console.log("DB Connect")
    } catch (error) {
        console.error(error)
        process.exit(1)
    }
}