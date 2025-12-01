import mongoose from "mongoose";
import { IDoctor } from "./doctor.dto";
import Doctor from "./doctor.schema";

export const  addDoctor = async ( userId : string , data : Omit<IDoctor , "userId">)=>{
   const result = await Doctor.create({
     ...data , 
     userId : userId
   })
   return result ;
}

export const getDoctors = async ()=>{
 return await Doctor.find();
}


export const getSingleDoctor = async (userId: mongoose.Types.ObjectId) => {
  return await Doctor.findOne({ userId });
};


export const getdocterById = async (id : string)=>{
  const doctor = await Doctor.findById(id)
  return doctor ;
}

export const updateById = async (id : string , data : Omit<IDoctor , "userId">)=>{
 
  const updatedDoctor = await Doctor.findByIdAndUpdate(id ,data , {new : true})
  return updatedDoctor ;
}

export const deleteById = async (id : string)=>{
  const deleted = await Doctor.findByIdAndDelete(id);
  return deleted ;
}