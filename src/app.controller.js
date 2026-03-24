import express from"express"
import check_connection from "./DB/DB.connection.js";
import { userRouter } from "./modules/users/user.controller.js";
const port=8000;
const app=express();


const bootStrap=()=>
{
    app.use(express.json());
    check_connection()
    app.get("/",(req,res,next)=>
    {
        res.status(201).json({message:"hello app ❤️"})
    })





    app.use("/users",userRouter)




    app.use("{/*demo}",(req,res,next)=>
    {
        throw new Error("invalid routing");
        
    })
    app.use((error,req,res,next)=>
    {
        res.status(409).json({message:error.message,stack:error.stack})
    })
    app.listen(port,()=>
    {
        console.log(`server is running on port  ${port}`);
    })
}

export default bootStrap;
