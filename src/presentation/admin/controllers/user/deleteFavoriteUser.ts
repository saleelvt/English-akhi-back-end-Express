import { IAdminDependencies } from "@/application/admin/interfaces/IAdminDependencies";
import { Favorite } from "@/infrastructure/database/models/favoriteSchema";
import { NextFunction, Request, Response } from "express";


export const userDeleteFavoriteByIdController = (dependencies: IAdminDependencies) => {
    return async (req: Request, res: Response, next: NextFunction): Promise<void | null | any> => {
        try {
        
            const { id } = req.params;
            const deletedUser = await Favorite.findByIdAndDelete(id);
            if (!deletedUser) {
                // No user found with this ID
                return res.status(404).json({ success: false, message: "Favorite not found" });
            }
            return res.status(200).json({ success: true, message: "Favorite deleted successfully" });
        } catch (error) {
            console.error("Failed to delete Favorite:", error);
            next(error);
        }
    };
};
