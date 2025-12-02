import { Router } from "express";
import * as doctorController from "./appointment.controller";
import { roleAuth } from "../../common/middleware/role-auth.middleware";
const router = Router();
router.post("/:id" , roleAuth(['patient']) , doctorController.createAppointent);

export default router
