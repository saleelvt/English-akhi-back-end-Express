import { NextFunction, Request, Response } from "express";
import { Course } from "@/infrastructure/database/models/adminCourseSchema";
import { IAdminDependencies } from "@/application/admin/interfaces/IAdminDependencies";

// Controller: Admin Toggle Course Status
export const adminToggleStatusController = (dependencies: IAdminDependencies) => {
    return async (req: Request, res: Response, next: NextFunction): Promise<void|any|null> => {
        try {
            // Get course ID from request parameters
            const { id } = req.params;

            // Validate course ID
            if (!id) {
                res.status(400).json({
                    success: false,
                    message: "Course ID is required"
                });
                return;
            }

            // Find the course by ID
            const course = await Course.findById(id);

            if (!course) {
                res.status(404).json({
                    success: false,
                    message: "Course not found"
                });
                return;
            }

            // Toggle the status
            const newStatus = course.status === "active" ? "inactive" : "active";

            // Update the course status
            const updatedCourse = await Course.findByIdAndUpdate(
                id,
                { status: newStatus },
                { new: true } // Return the updated document
            );

            // Return success response with updated status for frontend
            res.status(200).json({
                success: true,
                message: `Course status updated to ${newStatus}`,
                data: {
                    id: updatedCourse?._id,
                    courseName: updatedCourse?.courseName,
                    courseNameAr: updatedCourse?.courseNameAr,
                    status: updatedCourse?.status,
                    updatedAt: updatedCourse?.updatedAt
                }
            });

        } catch (error) {
            console.error("Failed to toggle course status:", error);
            next(error);
        }
    };
};