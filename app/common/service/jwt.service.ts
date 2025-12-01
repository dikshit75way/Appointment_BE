import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import dayjs from "dayjs"
import { IUser } from "../../modules/user/user.dto";

interface payload {
  _id : string ;
  role  :"admin" | "doctor" | "patient"
}




export const isValidPassword = async (value : string , password : string)=>{
  const compare = await bcrypt.compare(value , password);
  return compare ;
}

export const createToken = ( paylod : payload)=>{
  const jwtSecret = process.env.JWT_SECRET ?? '';
  console.log("user plan or not " , paylod);
  const accessToken = jwt.sign(paylod , jwtSecret , {
    expiresIn : process.env.ACCESS_TOKEN_EXPIRE! ?? "3Om"
  })

  const refreshtoken = jwt.sign(paylod , jwtSecret , {
    expiresIn : process.env.REFRESH_TOKEN_EXPIRE! ?? "2d"
  })

  return {accessToken , refreshtoken}
}

export const decodeToken = (token : string)=>{
const decode = jwt.decode(token) as jwt.JwtPayload;
const expired = dayjs.unix(decode.exp!).isBefore(dayjs());
return {...decode , expired} as IUser & {
  iat : number ,
  exp : number ,
  expired :  boolean 
}
}

export const verifytoken = (token : string) =>{
  const jwtSecret =process.env.JWT_SECRET ?? "";
  const decode = jwt.verify(token , jwtSecret);
  return decode as IUser ;
}