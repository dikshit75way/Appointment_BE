import { Router } from "express";
import { roleAuth } from "../../common/middleware/role-auth.middleware";
import * as doctorController from "./doctor.controller"

const router = Router();

router.post("/" , roleAuth(['admin' , 'doctor']) , doctorController.addDoctor)
.get("/"  , doctorController.getDoctors)
.get("/:id" , roleAuth(['admin']) , doctorController.getDoctorById)
.get("/:id/available-slots" , doctorController.getSlot)
.put("/:id" , roleAuth(['admin']) , doctorController.updateById)
.delete("/:id" , roleAuth(['admin']) , doctorController.deleteById)

export default router ;