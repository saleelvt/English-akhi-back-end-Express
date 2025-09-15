import { IAdminDependencies } from "@/application/admin/interfaces/IAdminDependencies";
import { NextFunction, Request, Response } from "express";
import { Course } from "@/infrastructure/database/models/adminCourseSchema";

export const adminUpdateCourseController = (dependencies: IAdminDependencies) => {

    return async (req: Request, res: Response, next: NextFunction): Promise<void | null | any> => {
        try {
            const { courseName, courseNameAr, description, descriptionAr, imageUrl, status } = req.body;
            const { id } = req.params; // Assuming course ID comes from URL params

            console.log("Update course data for the Update ", courseName);

            // Basic validation - check if course ID is provided
            if (!id) {
                return res.status(400).json({ 
                    success: false, 
                    message: "Course ID is required" 
                });
            }

            // Check if course exists
            const existingCourse = await Course.findById(id);
            if (!existingCourse) {
                return res.status(404).json({ 
                    success: false, 
                    message: "Course not found" 
                });
            }

            // Basic validation - check if at least one field is provided for update
            if (!courseName && !courseNameAr && !description && !descriptionAr && !imageUrl && !status) {
                return res.status(400).json({ 
                    success: false, 
                    message: "At least one field is required for update" 
                });
            }

            // Prepare update object
            const updateData: any = {};

            // Validate and process courseName if provided
            if (courseName !== undefined) {
                if (!courseName) {
                    return res.status(400).json({ 
                        success: false, 
                        message: "Course name cannot be empty" 
                    });
                }

                const trimmedCourseName = courseName.trim();
                if (!trimmedCourseName) {
                    return res.status(400).json({ 
                        success: false, 
                        message: "Course name must contain valid content" 
                    });
                }

                // Check if another course with same English name already exists (excluding current course)
                const existingCourseByName = await Course.findOne({ 
                    courseName: { $regex: new RegExp(`^${trimmedCourseName}$`, 'i') },
                    _id: { $ne: id }
                });

                if (existingCourseByName) {
                    return res.status(409).json({ 
                        success: false, 
                        message: "A course with this English name already exists" 
                    });
                }

                updateData.courseName = trimmedCourseName;
            }

            // Validate and process courseNameAr if provided
            if (courseNameAr !== undefined) {
                if (!courseNameAr) {
                    return res.status(400).json({ 
                        success: false, 
                        message: "Arabic course name cannot be empty" 
                    });
                }

                const trimmedCourseNameAr = courseNameAr.trim();
                if (!trimmedCourseNameAr) {
                    return res.status(400).json({ 
                        success: false, 
                        message: "Arabic course name must contain valid content" 
                    });
                }

                // Check if another course with same Arabic name already exists (excluding current course)
                const existingCourseByNameAr = await Course.findOne({ 
                    courseNameAr: trimmedCourseNameAr,
                    _id: { $ne: id }
                });

                if (existingCourseByNameAr) {
                    return res.status(409).json({ 
                        success: false, 
                        message: "A course with this Arabic name already exists" 
                    });
                }

                updateData.courseNameAr = trimmedCourseNameAr;
            }

            // Validate and process description if provided
            if (description !== undefined) {
                const trimmedDescription = description.trim();
                updateData.description = trimmedDescription;
            }

            // Validate and process descriptionAr if provided
            if (descriptionAr !== undefined) {
                const trimmedDescriptionAr = descriptionAr.trim();
                updateData.descriptionAr = trimmedDescriptionAr;
            }

            // Validate and process imageUrl if provided
            if (imageUrl !== undefined) {
                if (!imageUrl) {
                    return res.status(400).json({ 
                        success: false, 
                        message: "Image URL cannot be empty" 
                    });
                }

                const trimmedImageUrl = imageUrl.trim();
                if (!trimmedImageUrl) {
                    return res.status(400).json({ 
                        success: false, 
                        message: "Image URL must contain valid content" 
                    });
                }

                updateData.imageUrl = trimmedImageUrl;
            }

            // Validate and process status if provided
            if (status !== undefined) {
                const validStatus = ['active', 'inactive'].includes(status) ? status : 'active';
                updateData.status = validStatus;
            }

            // Update course in database
            const updatedCourse = await Course.findByIdAndUpdate(
                id,
                updateData,
                { 
                    new: true, // Return updated document
                    runValidators: true // Run mongoose validation
                }
            );

            if (!updatedCourse) {
                return res.status(404).json({ 
                    success: false, 
                    message: "Course not found" 
                });
            }

            return res.status(200).json({ 
                success: true, 
                message: "Course updated successfully",
                data: {
                    id: updatedCourse._id,
                    courseName: updatedCourse.courseName,
                    courseNameAr: updatedCourse.courseNameAr,
                    description: updatedCourse.description,
                    descriptionAr: updatedCourse.descriptionAr,
                    imageUrl: updatedCourse.imageUrl,
                    status: updatedCourse.status,
                    createdAt: updatedCourse.createdAt,
                    updatedAt: updatedCourse.updatedAt
                }
            });

        } catch (error: any) {
            console.error("Failed to update course:", error);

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
                    message: "Course already exists" 
                });
            }

            // Handle invalid ObjectId error
            if (error.name === 'CastError' && error.kind === 'ObjectId') {
                return res.status(400).json({ 
                    success: false, 
                    message: "Invalid course ID format" 
                });
            }

            next(error);
        }
    };
};