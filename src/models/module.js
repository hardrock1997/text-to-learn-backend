import mongoose from "mongoose";

const moduleSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true, // remove extra spaces
    },
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course", // reference to the parent course
      required: true,
    },
    lessons: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Lesson", // reference to Lesson collection
      },
    ],
  },
  {
    timestamps: true, // adds createdAt & updatedAt automatically
  }
);

// Export the model (collection name will be "modules")
export const Module = mongoose.model("Module", moduleSchema, "modules");
