import { model } from "mongoose";
import *as db_service from "../../DB/db.service.js";
import { userModel } from "../../models/user.model.js";
import { responseSuccessfully } from "../../common/utils/resposse.successfully.js";
import { compares, Hash } from "../../common/security/hash.security.js";
import { decrypt, encrypt } from "../../common/security/encrypt.security.js";
import { enumProvider } from "../../common/Enum/enum.user.js";


export const SignUp=async(req,res,next)=>
{
    const {userName,email,password,cPassword,age,gender,phone}=req.body
    if(password!==cPassword)
    {
        throw new Error("invalid password");
    }
    const userExist=await db_service.findOne({model:userModel,filter:{email:email}})
    if(userExist)
    {
        throw new Error("user already exist");   
    }
    else
    {
        const user=await db_service.create({model:userModel,data:{userName,email,password:Hash({plainText:password,salt_round:12}),age,gender,phone:encrypt(phone)}})
        responseSuccessfully({res:res,status:201,message:"done created",data:user})
    }
}

export const SignIn=async(req,res,next)=>
{
    const{email,password}=req.body;
    const user=await db_service.findOne({model:userModel,filter:{email:email,provider:enumProvider.system}})
    if(!user)
    {
        throw new Error("user not exist");
    }
    else
    {
        const match=compares({plainText:password,cipherText:user.password})
        if(!match)
        {
            throw new Error("invalid password");
        }
        responseSuccessfully({res:res,status:201,message:"done signin,",data:user})
    }
}


export const getProfile=async(req,res,next)=>
{
    const {_id}=req.params;
    const user=await db_service.findOne({
        model:userModel,
        filter:{_id:_id},
        select:"-password"
    })
    if(!user)
    {
        throw new Error("user not found");
    }else
    {
        responseSuccessfully({res,status:201,message:"user finded",data:{...user._doc,phone:decrypt(user.phone)}})
    }
}