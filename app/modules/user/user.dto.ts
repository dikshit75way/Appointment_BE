import type { baseDto } from "../../common/dto/base.dto";

export interface IUser extends baseDto {
  name : string ;
  email : string ;
  password : string ;
  phone?: string ;
  role : "doctor" | "admin" | "patient";
  refreshtoken? : string 
}

