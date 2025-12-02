import mongoose from "mongoose";
import type { Request, Response } from "express";
import asyncHandler from "express-async-handler";
import createHttpError from "http-errors";
import * as doctorService from "./doctor.service";
import * as userService from "../user/user.service";
import { createResponse } from "../../common/helper/response.config";
import {
  generateSlotsForSegment,
  isSlotInsideRange,
  timeToDateTime,
} from "../appointments/appointment.utils";
import Appointment from "../appointments/appointment.schema";
import { DateTime } from "luxon";
const TIMEZONE = process.env.TIMEZONE || "Asia/Kolkata";

export const addDoctor = asyncHandler(async (req, res) => {
  const userId = req.user?._id;

  if (!userId) {
    throw createHttpError(400, "userId is required");
  }
  const userObjectId = new mongoose.Types.ObjectId(userId);

  // Admin or the same doctor can access
  const loggedInUser = req.user;

  if (!loggedInUser) {
    throw createHttpError(401, "Unauthorized");
  }

  // If logged-in user is NOT admin, they must match the userId they are creating doctor info for
  if (loggedInUser.role !== "admin" && loggedInUser._id !== userId) {
    throw createHttpError(
      403,
      "Only admin or the same doctor can create this profile"
    );
  }

  const user = await userService.getById(userId);
  if (!user) throw createHttpError(404, "User not found");

  // The user should have "doctor" role BEFORE creating profile
  if (user.role !== "doctor") {
    throw createHttpError(400, "User is not assigned doctor role");
  }

  const existing = await doctorService.getSingleDoctor(userObjectId);
  if (existing) throw createHttpError(400, "Doctor profile already exists");

  const result = await doctorService.addDoctor(userObjectId, req.body);

  res.send(createResponse(result, "Doctor profile created"));
});

export const getDoctors = asyncHandler(async (req: Request, res: Response) => {
  const result = await doctorService.getDoctors();
  res.send(createResponse(result, "fetch created..."));
});

export const getDoctorById = asyncHandler(
  async (req: Request, res: Response) => {
    const result = await doctorService.getdocterById(req.params.id);
    res.send(createResponse(result, "fetch sucess.."));
  }
);

export const updateById = asyncHandler(async (req: Request, res: Response) => {
  const result = await doctorService.updateById(req.params.id, req.body);
  res.send(createResponse(result, "updated seccess"));
});

export const deleteById = asyncHandler(async (req: Request, res: Response) => {
  const result = await doctorService.deleteById(req.params.id);
  res.send(createResponse(result, "deleled success.."));
});

export const getSlot = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const { date } = req.query as { date?: string };
  if (!date) throw createHttpError(400, "data is required ");
  // validate date formet quickly
  const dt = DateTime.fromISO(date, { zone: TIMEZONE });
  if (!dt.isValid)
    throw createHttpError(403, "Invalid data formet (yyyy-mm-dd) ");

  const doctor = await doctorService.getdocterById(id);
  if (!doctor) throw createHttpError(404, "doctor not found ");
  console.log("doctor in slot" , doctor)

  /// check the holiday..
  const isHoliday = (doctor.holidays || []).some((h: any) => h.date === date);
  if (isHoliday) throw createHttpError(400, "you cant book on holiday");

  // working hour ine each day
const weekDay = dt.weekday % 7;

const workingSegments = (doctor.workingHours).filter(
  (s: any) => s.day === weekDay
);

if (!workingSegments.length)
  throw createHttpError(404, "no slots available");

  const consultationMins = doctor.consultationTime || 15;
  let rawSlots: string[] = [];
  for (const seg of workingSegments) {
    const segSlots = generateSlotsForSegment(
      date,
      seg.startTime,
      seg.endTime,
      consultationMins,
      TIMEZONE
    );
    rawSlots = rawSlots.concat(segSlots);
  }
  // remove break slots
  const breakSegments = (doctor.breaks || []).filter(
    (b: any) => b.day === undefined || Number(b.day) === weekDay
  );
  const afterBreakRemoval = rawSlots.filter((slot) => {
    for (const br of breakSegments) {
      if (isSlotInsideRange(date, slot, br.startTime, br.endTime, TIMEZONE))
        return false;
    }
    return true;
  });

  const appointments = await Appointment.find({
    doctorId: id,
    date,
    status: { $in: ["booked"] },
  }).lean();
  const bookedStartTime = new Set(appointments.map((a: any) => a.startTime));
  const afterBookingRemoval = afterBreakRemoval.filter(
    (slot) => !bookedStartTime.has(slot)
  );

  // 6) remove past slots if date is today (relative to TIMEZONE)
  const today = DateTime.now().setZone(TIMEZONE).toISODate();
  let finalSlots = afterBookingRemoval;
  if (date === today) {
    const now = DateTime.now().setZone(TIMEZONE);
    finalSlots = finalSlots.filter((slot) => {
      const slotDT = timeToDateTime(date, slot, TIMEZONE);
      // only include slots that are strictly after now
      return slotDT > now;
    });
  }

  // optional: sort slots ascending (they should already be)
  finalSlots.sort((a, b) => (a > b ? 1 : a < b ? -1 : 0));

  res.send(createResponse(finalSlots, "slots avaibles.."));
});
