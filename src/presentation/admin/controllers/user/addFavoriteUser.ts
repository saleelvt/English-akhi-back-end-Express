import { IAdminDependencies } from "@/application/admin/interfaces/IAdminDependencies";
import { NextFunction, Request, Response } from "express";
import { Favorite } from "@/infrastructure/database/models/favoriteSchema";
import { Lesson } from "@/infrastructure/database/models/adminDetailedCourseSchema";

export const userAddFavoriteController = (dependencies: IAdminDependencies) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void | null|any> => {
    try {
      const { userId, lessonId } = req.body;

      if (!userId || !lessonId) {
        return res.status(400).json({ message: "userId and lessonId are required" });
      }

      // Validate lesson exists
      const lesson = await Lesson.findById(lessonId);
      if (!lesson) {
        return res.status(404).json({ message: "Lesson not found" });
      }

      // Check if already favorited
      const existingFavorite = await Favorite.findOne({ userId, lessonId });
      if (existingFavorite) {
        return res.status(200).json({ message: "Lesson already in favorites" });
      }

      // Save favorite
      const favorite = new Favorite({ userId, lessonId });
      await favorite.save();

      return res.status(201).json({
        message: "Lesson added to favorites",
        data: favorite,
      });
    } catch (error) {
      console.error("Failed to add favorite:", error);
      next(error);
    }
  };
};
