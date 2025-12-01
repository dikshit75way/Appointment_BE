import mongoose from "mongoose";


export const initDb = async ():Promise<boolean>=>{
  return await new Promise((resolve, reject)=>{
    const mongoUrl = process.env.MONGO_URI ?? "";
    if(!mongoUrl) throw Error("mongoUri is not found..");
    mongoose.set("strictQuery" , false);
    mongoose.connect(mongoUrl)
    .then(()=>{
      console.log("db connected!")
      resolve(true);
    })
    .catch(reject)
  })
}
