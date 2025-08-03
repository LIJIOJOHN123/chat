import { createUser } from "../../service/auth.js"
import User from "../models/User.js"



export const register = async(req,res)=>{
    try {
        const {name, email, picture,status,password}= req.body
        const user = await createUser({name, email, picture,status,password})
        res.send(user)
    } catch (error) {
        res.status(500).send(error)
    }
}

export const login = async(req,res)=>{
    try {
        res.send("I am Lijo")
    } catch (error) {
        res.status(500).send(error)
    }
}


export const logout = async(req,res)=>{
    try {
        
    } catch (error) {
        res.status(500).send(error)
    }
}
export const refreshtoken = async(req,res)=>{
    try {
        
    } catch (error) {
        res.status(500).send(error)
    }
}