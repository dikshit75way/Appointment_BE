import {Types} from "mongoose";
import { baseDto } from "../../common/dto/base.dto";

export interface IWorkingHour {
  day : number ;
  startTime : string ;
  endTime : string
}

export interface  IBreak {
  day : number ;
  startTime : string ;
  endTime : string ;
}

export interface IHolidays {
  date : string ;
}

export interface IDoctor extends baseDto{
  userId : Types.ObjectId ;
  specialization : string ;
  consultationTime : number ;
  workingHours : IWorkingHour[] ;
  breaks : IBreak[];
  holidays : IHolidays[];
}