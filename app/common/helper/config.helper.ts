import path from "path";
import dontenv from "dotenv";
import process from "process";

export const loadingConfig = () =>{
  const env = process.env.NODE_ENV ?? "local";
  const file = path.join(process.cwd() , `.env.${env}`);
  dontenv.config({path : file});
}