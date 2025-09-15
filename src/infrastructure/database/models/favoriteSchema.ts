import { Schema, model } from "mongoose";

const favoriteSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User", // reference to User
      required: true,
    },
    lessonId: {
      type: Schema.Types.ObjectId,
      ref: "Lesson", // reference to Lesson
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Ensure one lesson can only be favorited once per user
favoriteSchema.index({ userId: 1, lessonId: 1 }, { unique: true });

export const Favorite = model("Favorite", favoriteSchema);
