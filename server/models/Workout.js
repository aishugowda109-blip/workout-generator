const mongoose = require("mongoose");

const exerciseSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    detail: { type: String, default: "" },
  },
  { _id: false }
);

const workoutSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    age: { type: Number },
    gender: { type: String, enum: ["Male", "Female", "Other"] },
    height: { type: Number }, // cm
    weight: { type: Number }, // kg
    level: {
      type: String,
      enum: ["Beginner", "Intermediate", "Advanced"],
      required: true,
    },
    goal: {
      type: String,
      enum: ["Weight Loss", "Muscle Gain", "Strength", "Endurance", "Flexibility"],
      required: true,
    },
    equipment: {
      type: String,
      enum: ["None", "Dumbbells", "Resistance Bands", "Kettlebell", "Gym Equipment"],
      default: "None",
    },
    workoutType: {
      type: String,
      enum: ["Cardio", "Strength", "HIIT", "Yoga", "Full Body"],
      required: true,
    },
    duration: {
      type: String,
      enum: ["15 Minutes", "30 Minutes", "45 Minutes", "60 Minutes"],
      required: true,
    },
    bmi: { type: Number },
    plan: [exerciseSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Workout", workoutSchema);
