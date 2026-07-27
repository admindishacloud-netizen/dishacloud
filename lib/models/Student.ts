import mongoose, { Schema, InferSchemaType, models, model } from "mongoose";

const StudentSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email"],
    },
    phone: { type: String, required: true, trim: true, maxlength: 30 },
    plan: { type: String, required: true, trim: true },
    experience: {
      type: String,
      enum: ["Beginner", "Some coding", "Working developer"],
      default: "Beginner",
    },
    goal: { type: String, trim: true, maxlength: 1000, default: "" },
    status: {
      type: String,
      enum: ["New", "Contacted", "Enrolled"],
      default: "New",
    },
  },
  { timestamps: true }
);

export type StudentDoc = InferSchemaType<typeof StudentSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const Student =
  models.Student || model("Student", StudentSchema);
