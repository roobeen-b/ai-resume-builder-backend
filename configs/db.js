import mongoose from "mongoose";

const connectDB = async () => {
  try {
    mongoose.connection.on("connected", () => {
      console.log("MongoDB connected");
    });

    let mongoDBURL = process.env.MONGODB_URL;
    const projectName = "resume-builder";

    if (!mongoDBURL) {
      throw new Error(
        "Please provide MONGODB_URL in the environment variables"
      );
    }

    if (mongoDBURL.endsWith("/")) {
      mongoDBURL = mongoDBURL.slice(0, -1);
    }

    await mongoose.connect(`${mongoDBURL}/${projectName}`);
  } catch (error) {
    console.log("MongoDB connection error", error);
  }
};

export default connectDB;
