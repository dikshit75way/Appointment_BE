import type { ErrorRequestHandler } from "express";
import type { ErrorResponse } from "../helper/response.config";
const errorHanlder : ErrorRequestHandler= (err , req ,res,next)=>{
  const response :ErrorResponse = {
    success : false ,
    error_code : (err?.status ?? 500) as number ,
    message : (err?.message ?? "something went wrong"),
    data : err?.data ?? {}
  }

  res.status(response.error_code).send(response);
  next()
}

export default errorHanlder ;