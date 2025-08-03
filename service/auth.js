import createHttpError from "http-errors"
import validator from "validator"
import User from "../src/models/User.js"
export const createUser = async(userData)=>{
    const {name, email, picture,status,password} =userData
    if(!name||!email||!password){
        throw createHttpError.BadRequest("Please fill all the fields")
    } 
    if(!validator.isLength(name, {
        min:2,
        max:16
    })){
        throw createHttpError.BadRequest("Make sure your name between 2 and 16 char")
    }
    if(status && status.length>64){
        throw createHttpError.BadGateway(("Please make sure your char 86 char"))
    }
    if(!validator.isEmail(email)){
        throw createHttpError.BadRequest("Please provide a valid email address")
    }
    const userExist = await User.findOne({email})
    if(userExist){
        throw createHttpError.BadRequest("This email already exist")
    }
    if(!validator.isLength(password,{
        min:6,
        max:28
    })){
        throw createHttpError.BadRequest("Please make sure your password between 6 and 128 char")
    }
    const user = await new User({name, email, picture,status,password}).save()
     return user
}