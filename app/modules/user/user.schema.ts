import mongoose  from "mongoose";
import type { IUser } from "./user.dto";

const userSchema = new mongoose.Schema<IUser>({
  name : {type : String , required : true},
  email : {type : String , required : true , unique : true},
  password : {type : String , required : true },
  phone : {type : String , required : true},
  refreshtoken : {type : String , required : false},
  role : {
    type : String ,
    enum : ['admin' , 'doctor' , 'patient'],
    default : "patient"
  } ,
} ,
{timestamps: true}
);

export default mongoose.model<IUser>("User" , userSchema);