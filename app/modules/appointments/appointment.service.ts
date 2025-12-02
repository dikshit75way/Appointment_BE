import Appointment from "./appointment.schema";

interface Ireq {
  startTime : string ;
  endTime : string ;
}

export const createAppointent = async (id : string , userId : string , date : string  , data : Ireq)=>{
  const result = await Appointment.create({
   ...data ,
   doctorId : id ,
   patientId : userId ,
   date : date
  })

  return result ;
}

