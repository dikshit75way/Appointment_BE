import { Types } from "mongoose";
import { baseDto } from "../../common/dto/base.dto";

export interface IAppointment extends baseDto{
  doctorId : Types.ObjectId ;
  patientId : Types.ObjectId ;
  date : string ;
  startTime : string ;
  endTime : string ;
  status : "booked" | "cancelled" | "no-show";
}
