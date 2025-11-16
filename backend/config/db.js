import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGOURL);
    console.log("connected  to  the  database");
  } catch (error) {
    console.error("could not  connect  to  the  Database", error);
  }
};
