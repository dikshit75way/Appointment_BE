import mongoose from "mongoose";
import type { Request, Response } from "express";
import asyncHandler from "express-async-handler";
import createHttpError from "http-errors";
import * as doctorService from "./doctor.service";
import * as userService from "../user/user.service";
import { createResponse } from "../../common/helper/response.config";

export const addDoctor = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user?._id) {
    throw createHttpError(401, "Unauthorized");
  }

  // Convert string → ObjectId
  const userObjectId = new mongoose.Types.ObjectId(req.user._id);

  // Check if user exists
  const user = await userService.getById(req.user._id as string);
  if (!user) {
    throw createHttpError(404, "User not found");
  }

  // Check if doctor exists
  const existing = await doctorService.getSingleDoctor(userObjectId);
  if (existing) {
    throw createHttpError(400, "Doctor profile already exists");
  }

  // Create doctor
  const result = await doctorService.addDoctor(
    req.user._id as string,
    req.body
  );
  res.send(createResponse(result, "doctor created.."));
});

export const getDoctors = asyncHandler (
  async (req : Request , res : Response)=>{
    const result = await doctorService.getDoctors();
    res.send(createResponse(result , "fetch created..."))
  }
)

export const getDoctorById = asyncHandler (
  async (req : Request , res:Response)=>{
    const result = await doctorService.getdocterById(req.params.id);
    res.send(createResponse(result , "fetch sucess.."));
  }
)

export  const updateById = asyncHandler (
  async (req : Request , res : Response)=>{
    const result = await doctorService.updateById(req.params.id , req.body);
    res.send(createResponse(result , "updated seccess"))
  }
)

export const deleteById = asyncHandler (
 async (req:Request , res : Response)=>{
  const result = await doctorService.deleteById(req.params.id);
  res.send(createResponse(result , "deleled success.."))
 }

)
