import { Router } from "express";
import userRoutes from "./modules/user/user.routes";
import doctorRoutes from "./modules/doctors/doctor.route"
import appointmentRoutes from "./modules/appointments/appointment.routes"

const router = Router() ;

router.use("/user" , userRoutes);
router.use("/doctor" , doctorRoutes);
router.use("/appointment" , appointmentRoutes);



export default router ;
