import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      
      minlength: [2, "Name must be at least 2 characters"],
    },
    rollNumber: {
      type: String,
      required: [true, "Roll number is required"],

      unique: true, 
    },
    marks: {
      type: Number,
      required: [true, "Marks is required"],
      min: [0, "Marks must be >= 0"],
      max: [100, "Marks must be <= 100"],
    },
  },
  { timestamps: true }
);

export default mongoose.model("Student", studentSchema);