import mongoose from "mongoose";
import type { IDoctor } from "./doctor.dto";

const workingHourSchema = new mongoose.Schema(
  {
    day: { type: Number, required: true }, // 0 = Sunday
    startTime: { type: String, required: true }, // "09:00"
    endTime: { type: String, required: true } // "17:00"
  },
  { _id: false }
);

const breakSchema = new mongoose.Schema(
  {
    day: { type: Number, required: true },
    startTime: { type: String, required: true },
    endTime: { type: String, required: true }
  },
  { _id: false }
);

const holidaySchema = new mongoose.Schema(
  {
    date: { type: String, required: true } // "2025-12-15"
  },
  { _id: false }
);

const doctorSchema = new mongoose.Schema<IDoctor>(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    specialization: {
      type: String,
      required: true
    },

    consultationTime: {
      type: Number,
      required: true
    },

    workingHours: {
      type: [workingHourSchema],
      default: []
    },

    breaks: {
      type: [breakSchema],
      default: []
    },

    holidays: {
      type: [holidaySchema],
      default: []
    }
  },
  {
    timestamps: true
  }
);

const Doctor = mongoose.model<IDoctor>("Doctor" , doctorSchema);

export default Doctor ;