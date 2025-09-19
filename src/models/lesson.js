import mongoose from "mongoose";

const lessonSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true, // remove extra spaces
    },
    content: {
      type: [mongoose.Schema.Types.Mixed], // flexible structured blocks (e.g., text, images, code, etc.)
      required: true,
      default: [],
    },
    isEnriched: {
      type: Boolean,
      default: false, // indicates if AI-enhanced content
    },
    module: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Module", // reference to parent module
      required: true,
    },
  },
  {
    timestamps: true, // adds createdAt & updatedAt automatically
  }
);

// Export the model (collection name will be "lessons")
export const Lesson = mongoose.model("Lesson", lessonSchema, "lessons");
