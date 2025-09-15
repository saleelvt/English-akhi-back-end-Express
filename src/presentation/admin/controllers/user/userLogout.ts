import { IAdminDependencies } from "@/application/admin/interfaces/IAdminDependencies";
import { NextFunction, Request, Response } from "express";
// import { User } from "@/infrastructure/database/models/adminUserSchema";
import { User } from "@/infrastructure/database/models/adminUserSchema";

export const userLogoutController = (dependencies: IAdminDependencies) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void | any | null> => {
    try {
      // req.user is set by auth middleware
      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: "Not authenticated",
        });
      }

      // Clear the stored token
      await User.findByIdAndUpdate(req.user.id, { 
        accessToken: null 
      });

      return res.status(200).json({
        success: true,
        message: "Successfully logged out",
      });
    } catch (error) {
      console.error("Logout error:", error);
      next(error);
    }
  };
};