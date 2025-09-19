import mongoose from "mongoose";


const userSchema = new mongoose.Schema(
  {
    sub: {
      type: String,
      required: true,
      unique: true, // Auth0 unique ID like "google-oauth2|123456789"
    },
    email: {
      type: String,
      required: true,
    },
    name: {
      type: String,
    },
    picture: {
      type: String,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true } // automatically adds updatedAt
);

export const User = mongoose.model("User", userSchema);

