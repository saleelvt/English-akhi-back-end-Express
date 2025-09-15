import { adminGetUsersController } from './getVerifiedUsers';
import { IAdminDependencies } from "@/application/admin/interfaces/IAdminDependencies";
import { loginAdminController } from "./adminLogin";
import { addVerifiedUserController } from "./addVerifiedUser";
import { adminDeleteUserController } from './deleteUser';
import { adminAddCourseController } from './addCourse';
import { adminGetCourseController } from './getCourse';
import { adminGetCoursebyIdController } from './getCourseByid';
import { adminAddDetailedCourseController } from './addDetailedCourse';
import { adminDeleteDetailedCourseByIdController } from './deleteDetailedCourse';
import { adminToggleStatusController } from './courseStatus';
import { userAddFavoriteController } from './user/addFavoriteUser';
import { userGetFavoriteController } from './user/getFavoriteUser';
import { userDeleteFavoriteByIdController } from './user/deleteFavoriteUser';
import { adminUpdateCourseController } from './updateCourse';
import { adminGetLessonByIdController } from './GetLessonById';
import { adminUpdateLessonByIdController } from './UpdateLessonById';
import { userGetCourseByIdUserController } from './user/getCourseUserById';
import { userGetCoursesUserController } from './user/getCoursesUser';






// user imports 

import { userLoginController } from './user/loginUser';



export const adminController = (dependencies: IAdminDependencies) => {
    return {
        loginAdmin: loginAdminController(dependencies), // No change needed here.
        addVerifiedUser:addVerifiedUserController(dependencies),
        getVerifiedUsers:adminGetUsersController(dependencies),
        DeleteVerifiedUser:adminDeleteUserController(dependencies),
        getCoursebyIdUser:userGetCourseByIdUserController(dependencies),
        getCourseUser:userGetCoursesUserController(dependencies),
      



        // user section 

        loginUser:userLoginController(dependencies),
        addFavoriteUser:userAddFavoriteController(dependencies),
        getFavoriteUser:userGetFavoriteController(dependencies),
        deleteFavoriteUser:userDeleteFavoriteByIdController(dependencies),


        AddCourse:adminAddCourseController(dependencies),
        getCourse:adminGetCourseController(dependencies),
        getCoursebyId:adminGetCoursebyIdController(dependencies),
        toggleStatusCourse:adminToggleStatusController(dependencies),
        updateCourse:adminUpdateCourseController(dependencies),


        AddDetailedCourse:adminAddDetailedCourseController(dependencies),
        GetLessonById:adminGetLessonByIdController(dependencies),
        UpdateLessonById:adminUpdateLessonByIdController(dependencies),
        deleteDetailedCourse:adminDeleteDetailedCourseByIdController(dependencies),

    };
};
