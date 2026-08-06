import app from './app.js';
import dotenv from 'dotenv';
import { connectMongoDatabase } from './config/db.js';
dotenv.config({path:'backend/config/config.env'})

connectMongoDatabase();
process.on('uncaughtException',(err)=>{
    console.log(`Error: ${err.message}`);
    console.log(`server is shutting down,due to uncaught exception error`);
    process.exit(1)
})

// app.get('/',(req,res)=>{
//     res.status(200).json({
//         message:"All products"  
//     })
// })

const port=process.env.PORT || 3000
const server=app.listen(port,()=>{
    console.log(`server running in port ${port}`);
})
process.on('unhandledRejection',(err)=>{
    console.log(`error:${err.message}`);
    console.log(`Server is shutting down,due to unhandled promise rejection`);
    server.close(()=>{
        process.exit(1)
    })
    //closing the server because of this unhandled rejection error
})
