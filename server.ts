import express from "express";
import { type Express , type Request , type Response } from "express";
import http from "http";
import morgan from "morgan";
 import { loadingConfig } from "./app/common/helper/config.helper";
 loadingConfig();
 import { initDb } from "./app/common/service/databse.service";
 import cors from "cors" ;
 import errorHanlder from "./app/common/middleware/errorHandler.middleware";
 import { IUser } from "./app/modules/user/user.dto";
 import routes from "./app/routes"

 const port = Number(process.env.PORT) ?? 3000 ;
 const app = express();
 

 app.use(cors());
 app.use(express.json());
 app.use(morgan('dev'));

 declare global {
  namespace Express {
    interface User extends Omit<IUser, "password"> {}
    interface Request {
      user?: User;
    }
  }
}

 const initApp = async () =>{
   await initDb();

   app.use("/api" , routes);
   app.get("/" , (req : Request , res : Response)=>{
    res.send("server is running..");
   })
   app.use(errorHanlder);
   http.createServer(app).listen(port , ()=>{
    console.log("Server is running on port" , port);
   })
 }

 initApp();