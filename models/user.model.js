import { Timestamp } from "mongodb";
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{
        type: String,
        required: [true,'User name required'],
        trim:true,
        minLength:2,
        maxLength:50,
    },
    email:{
        type: String,
        required: [true,'User Email is required'],
        unique:true,
        trim:true,
        lowercase:true,
        match:[/\S+@\S+\.\S+/, 'Please fill a valid email address']
        
    },
    password:{
        type:String,
        required:[true,'User password is required'],
        minLength: 6
    }
}, {timestamps:true});

const User = mongoose.model('User',userSchema);

export default User;