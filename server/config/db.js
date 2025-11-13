import mongoose from 'mongoose';

export const connectDB = async (uri) => {
  try {
    await mongoose.connect(process.env.MONGO_URI || uri);
    console.log("MongoDB Connected");
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};