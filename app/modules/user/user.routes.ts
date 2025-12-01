import { Router } from "express";
const router = Router();
import * as userController from "./user.controller"

router
.post("/" , userController.register)
.post("/login" , userController.login);

export default router ;