import { IAdminDependencies } from "@/application/admin/interfaces/IAdminDependencies";
import { NextFunction, Request, Response } from "express";
import { Course } from "@/infrastructure/database/models/adminCourseSchema";
import { Lesson } from "@/infrastructure/database/models/adminDetailedCourseSchema";

export const adminUpdateLessonByIdController = (dependencies: IAdminDependencies) => {

    return async (req: Request, res: Response, next: NextFunction): Promise<void | null | any> => {
        try {
            const {
                courseId,
                lessonTitle,
                lessonTitleAr,
                lessonNumber,
                lessonDate,
                youtubeUrl,
                thumbnailUrl,
                lessonDuration
            } = req.body;
            
            const { id } = req.params; // Get lesson ID from URL params

          

            // Basic validation - check if lesson ID is provided
            if (!id) {
                return res.status(400).json({
                    success: false,
                    message: "Lesson ID is required"
                });
            }

            // Check if lesson exists
            const existingLesson = await Lesson.findById(id);
            if (!existingLesson) {
                return res.status(404).json({
                    success: false,
                    message: "Lesson not found"
                });
            }

            // Basic validation - check if at least one field is provided for update
            if (!courseId && !lessonTitle && !lessonTitleAr && !lessonNumber && 
                !lessonDate && !youtubeUrl && !thumbnailUrl && !lessonDuration) {
                return res.status(400).json({
                    success: false,
                    message: "At least one field is required for update"
                });
            }

            // Prepare update object
            const updateData: any = {};

            // Validate and process courseId if provided
            if (courseId !== undefined) {
                if (!courseId) {
                    return res.status(400).json({
                        success: false,
                        message: "Course ID cannot be empty"
                    });
                }

                // Check if course exists
                const courseExists = await Course.findById(courseId);
                if (!courseExists) {
                    return res.status(404).json({
                        success: false,
                        message: "Course not found"
                    });
                }

                updateData.courseId = courseId;
            }

            // Validate and process lessonTitle if provided
            if (lessonTitle !== undefined) {
                if (!lessonTitle || !lessonTitle.trim()) {
                    return res.status(400).json({
                        success: false,
                        message: "Lesson title cannot be empty"
                    });
                }
                updateData.lessonTitle = lessonTitle.trim();
            }

            // Validate and process lessonTitleAr if provided
            if (lessonTitleAr !== undefined) {
                if (!lessonTitleAr || !lessonTitleAr.trim()) {
                    return res.status(400).json({
                        success: false,
                        message: "Arabic lesson title cannot be empty"
                    });
                }
                updateData.lessonTitleAr = lessonTitleAr.trim();
            }

            // Validate and process lessonNumber if provided
            if (lessonNumber !== undefined) {
                if (!lessonNumber || lessonNumber <= 0) {
                    return res.status(400).json({
                        success: false,
                        message: "Lesson number must be a positive number"
                    });
                }

                // Use the courseId from update data if provided, otherwise use existing lesson's courseId
                const targetCourseId = updateData.courseId || existingLesson.courseId;

                // Check if lesson number already exists for this course (excluding current lesson)
                const existingLessonWithNumber = await Lesson.findOne({
                    courseId: targetCourseId,
                    lessonNumber: lessonNumber,
                    _id: { $ne: id }
                });

                if (existingLessonWithNumber) {
                    return res.status(400).json({
                        success: false,
                        message: "Lesson number already exists for this course"
                    });
                }

                updateData.lessonNumber = lessonNumber;
            }

            // Validate and process lessonDate if provided
            if (lessonDate !== undefined) {
                if (!lessonDate) {
                    return res.status(400).json({
                        success: false,
                        message: "Lesson date cannot be empty"
                    });
                }

                const parsedDate = new Date(lessonDate);
                if (isNaN(parsedDate.getTime())) {
                    return res.status(400).json({
                        success: false,
                        message: "Invalid lesson date format"
                    });
                }

                updateData.lessonDate = parsedDate;
            }

            // Validate and process youtubeUrl if provided
            if (youtubeUrl !== undefined) {
                if (!youtubeUrl || !youtubeUrl.trim()) {
                    return res.status(400).json({
                        success: false,
                        message: "YouTube URL cannot be empty"
                    });
                }
                updateData.youtubeUrl = youtubeUrl.trim();
            }

            // Validate and process thumbnailUrl if provided
            if (thumbnailUrl !== undefined) {
                if (!thumbnailUrl || !thumbnailUrl.trim()) {
                    return res.status(400).json({
                        success: false,
                        message: "Thumbnail URL cannot be empty"
                    });
                }
                updateData.thumbnailUrl = thumbnailUrl.trim();
            }

            // Validate and process lessonDuration if provided
            if (lessonDuration !== undefined) {
                if (!lessonDuration || !lessonDuration.trim()) {
                    return res.status(400).json({
                        success: false,
                        message: "Lesson duration cannot be empty"
                    });
                }
                updateData.lessonDuration = lessonDuration.trim();
            }

            // Update lesson in database
            const updatedLesson = await Lesson.findByIdAndUpdate(
                id,
                updateData,
                {
                    new: true, // Return updated document
                    runValidators: true // Run mongoose validation
                }
            ).populate('courseId', 'courseName courseNameAr'); // Optionally populate course details

            if (!updatedLesson) {
                return res.status(404).json({
                    success: false,
                    message: "Lesson not found"
                });
            }

            return res.status(200).json({
                success: true,
                message: "Lesson updated successfully",
                data: updatedLesson
            });

        } catch (error: any) {
            console.error("Failed to update lesson:", error);

            // Handle MongoDB validation errors
            if (error.name === 'ValidationError') {
                const validationErrors = Object.values(error.errors).map((err: any) => err.message);
                return res.status(400).json({
                    success: false,
                    message: "Validation failed",
                    errors: validationErrors
                });
            }

            // Handle MongoDB duplicate key error
            if (error.code === 11000) {
                return res.status(409).json({
                    success: false,
                    message: "Duplicate lesson data"
                });
            }

            // Handle invalid ObjectId error
            if (error.name === 'CastError' && error.kind === 'ObjectId') {
                return res.status(400).json({
                    success: false,
                    message: "Invalid lesson ID or course ID format"
                });
            }

            return res.status(500).json({
                success: false,
                message: "Internal server error",
                error: error.message
            });
        }
    };
};