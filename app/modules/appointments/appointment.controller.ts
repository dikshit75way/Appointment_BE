import asyncHandler from "express-async-handler";
import * as appointmentService from "./Appointment.service"
import type { Request, Response } from "express";
import { createResponse } from "../../common/helper/response.config";
export const createAppointent = asyncHandler(
  async (req: Request, res: Response) => {
    const id = req.params as string ;
    const userId = req.user?._id ;
    console.log(typeof userId)
    const { date } = req.query as { date: string };
    const result = await appointmentService.createAppointent(id , userId , date , req.body);
    res.send(createResponse(result , "booked successfully.."))
  }
);
