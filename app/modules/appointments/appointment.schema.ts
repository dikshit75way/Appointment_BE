import mongoose, { Schema } from "mongoose";
import { IAppointment } from "./appointment.dto";

const AppointmentSchema = new Schema<IAppointment>(
  {
    doctorId: { type: Schema.Types.ObjectId, ref: "Doctor", required: true, index: true },
    patientId: { type: Schema.Types.ObjectId, ref: "User" },
    date: { type: String, required: true }, // YYYY-MM-DD
    startTime: { type: String, required: true }, // "09:15"
    endTime: { type: String, required: true },
    status: { type: String, default: "booked" },
  },
  { timestamps: true }
);

AppointmentSchema.index({ doctorId: 1, date: 1, startTime: 1 });

const Appointment = mongoose.model<IAppointment>("Appointment" , AppointmentSchema);
export default Appointment ;