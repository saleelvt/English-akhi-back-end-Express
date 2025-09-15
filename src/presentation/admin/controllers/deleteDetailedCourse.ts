import { IAdminDependencies } from "@/application/admin/interfaces/IAdminDependencies";
import { NextFunction, Request, Response } from "express";
import { Lesson } from "@/infrastructure/database/models/adminDetailedCourseSchema";

export const adminDeleteDetailedCourseByIdController = (dependencies: IAdminDependencies) => {
    return async (req: Request, res: Response, next: NextFunction): Promise<void | null | any> => {
        try {
            console.log("delete lesson api find ");
            const { id } = req.params;
            const deletedUser = await Lesson.findByIdAndDelete(id);
            if (!deletedUser) {
                // No user found with this ID
                return res.status(404).json({ success: false, message: "Lesson not found" });
            }
            return res.status(200).json({ success: true, message: "Lesson deleted successfully" });
        } catch (error) {
            console.error("Failed to delete user:", error);
            next(error);
        }
    };
};
