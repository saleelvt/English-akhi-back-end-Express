import { NextFunction, Request, Response } from "express";
import { Favorite } from "@/infrastructure/database/models/favoriteSchema";
import { IAdminDependencies } from "@/application/admin/interfaces/IAdminDependencies";

export const userGetFavoriteController = (dependencies: IAdminDependencies) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void | null|any> => {
    try {
      const { id } = req.params; // userId from params

      if (!id) {
        return res.status(400).json({ success: false, message: "User ID is required" });
      }

      // Find all favorites for user and populate lesson details
      const favorites = await Favorite.find({ userId: id })
        .populate("lessonId") 
        .exec();

      if (!favorites || favorites.length === 0) {
        return res.status(200).json({
          success: true,
          message: "No favorites found",
          data: [],
        });
      }

      // Extract only lesson details from populated docs
      const favoriteLessons = favorites.map((fav) => fav.lessonId);

      return res.status(200).json({
        success: true,
        message: "Favorites fetched successfully",
        data: favoriteLessons,
      });
    } catch (error) {
      console.error("Failed to fetch favorites:", error);
      next(error);
    }
  };
};
