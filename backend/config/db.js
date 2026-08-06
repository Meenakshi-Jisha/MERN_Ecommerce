import mongoose from "mongoose";

export const connectMongoDatabase=()=>{
    mongoose.connect(process.env.DB_URI)
        .then(()=>{
            console.log(`MongoDB connected with server`);
        })
        // .catch((err)=>{
        //     console.log(err.message);
        // })
}