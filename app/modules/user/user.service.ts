import { IUser } from "./user.dto";
import userSchema from "./user.schema";
import bcrypt from "bcrypt"

export const createUser = async ( data : Omit<IUser , "_id" | "createdAt" | "updatedAt">)=>{
  const hashPassword = await bcrypt.hash(data.password , 10);
  const result = userSchema.create({
    ...data ,
    password : hashPassword
  })
  return result ;
}

export const getUserByEmail = async (email : string)=>{
  return await userSchema.findOne({email})
}

export const getById = async (id : string)=>{
  return await userSchema.findById(id);
}

