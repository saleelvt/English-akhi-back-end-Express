import { NextFunction, Request, Response } from "express";

import { IAdminDependencies } from "@/application/admin/interfaces/IAdminDependencies";
import { Lesson } from "@/infrastructure/database/models/adminDetailedCourseSchema";

// Controller: Admin Get Course by ID with Lessons
export const adminGetLessonByIdController = (dependencies: IAdminDependencies) => {
    return async (req: Request, res: Response, next: NextFunction): Promise<void|any|null> => {
        try {
            // Get course ID from request parameters
            const { id } = req.params;

            // Fetch course from the database
            const course = await Lesson.findById(id);

            if (!course) {
                return res.status(404).json({ 
                    success: false, 
                    message: "Lesson not found" 
                });
            }

           
            // Successful response with course and lesson data
            return res.status(200).json({ 
                success: true, 
                message: "Lesson fetched successfully", 
                data: course 
            });
        } catch (error) {
            console.error("Failed to fetch course and lessons:", error);
            next(error);
        }
    };
};