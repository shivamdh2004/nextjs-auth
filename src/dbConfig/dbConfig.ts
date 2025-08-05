import mongoose from "mongoose";
import { log } from "node:console";

export async function connect() {
    try {
        mongoose.connect(process.env.MONGO_URI!) // we add the exclamation to mention that this url will always work and remove the error of the typescript
        const connection = mongoose.connection;
        connection.on("connected",()=>{
            console.log("mongoDB connected successfully");
            
        })

        connection.on("error",(err)=>{
            console.log("mongoDB connection error", err);
            process.exit();
        })
    } catch (error) {
        console.log("something went wrong");
        console.log(error);
        
    }
}