import asyncHandler from "express-async-handler";
import type { Request ,Response } from "express";
import * as  userSerive from "./user.service"
import { createResponse } from "../../common/helper/response.config";
import createHttpError from "http-errors"
import * as jwtService from "../../common/service/jwt.service"

export const register = asyncHandler (
  async (req:Request , res : Response)=>{
   const result = await userSerive.createUser(req.body);
   res.send(createResponse(result , "user register success!"))

  }
)

export const login = asyncHandler (
  async (req : Request , res : Response)=>{
    const {email , password} = req.body;
    const user = await userSerive.getUserByEmail(email);
    if(!user) throw createHttpError(404 , "user not found");
    const isMatch = await jwtService.isValidPassword(password , user.password);
    if(!isMatch) throw createHttpError(402 , "invalid credentials")
    const payload = {_id : user._id , role : user.role}
    const tokens = await jwtService.createToken(payload);
  const accessToken = tokens.accessToken
     user.refreshtoken = tokens.refreshtoken ;
     await user.save();
     const result = {user , token : accessToken};
     res.send(createResponse(result , "login sucess!"));
  }
)

