import mongoose from "mongoose";
import { enumGender, enumProvider } from "../common/Enum/enum.user.js";


const userSchema=new mongoose.Schema({
    firstName:{
        type:String,
        required:true,
        minLength:[3,"firstName must be greater than 3 char"],
        maxLength:[10,"firstName must be less than 10 char"],
        trim:true
    },
    lastName:{
        type:String,
        required:true,
        minLength:[3,"lastName must be greater than 3 char"],
        maxLength:[10,"lastName must be less than 10 char"],
        trim:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        trim:true,
        lowercase:true
    },
    password:{
        type:String,
        required:true,
        trim:true
    },
    age:{
        type:Number,
        required:true,
        min:[18,'age must be greater or equal than 18'],
        max:[60,'age must be less or equal than 60']
    },
    gender:{
        type:String,
        enum:Object.values(enumGender),
        default:enumGender.male
    },
    phone:{
        type:String,
        required:true
    },
    profilePicture:String,
    confirmed:Boolean,
    provider:{
        type:String,
        enum:Object.values(enumProvider),
        default:enumProvider.system
    }
},{
    timestamps:true,
    strictQuery:true,
    toJSON:{
        virtuals:true
    }
})

userSchema.virtual("userName").get(function()
{
    return this.firstName+" "+this.lastName; 
}).set(function(v)
{
    this.firstName=v.split(" ")[0];
    this.lastName=v.split(" ")[1];
})

export const userModel=mongoose.models.user || mongoose.model("user",userSchema);

