import mongoose from "mongoose";

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    creator: {
      type: String,
      required: true, // store Auth0 `sub` or email of creator
    },
    modules: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Module", // reference Module collection
      },
    ],
    tags: [
      {
        type: String,
        trim: true,
      },
    ],
  },
  {
    timestamps: true, // automatically adds createdAt & updatedAt
  }
);

courseSchema.index(
  { creator: 1, title: 1 },
  { unique: true, collation: { locale: "en", strength: 2 } }
);


// Export model (collection name will be "courses")
export const Course = mongoose.model("Course", courseSchema, "courses");
