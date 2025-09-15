import { adminController } from '@/presentation/admin/controllers';
import { IAdminDependencies } from './../../application/admin/interfaces/IAdminDependencies';
import { Router } from 'express';
import { authMiddleware } from '@/utilities/jwt/userJwt';
export const adminRoutes = (dependencies: IAdminDependencies) => {
    const { loginAdmin,addVerifiedUser,getVerifiedUsers,DeleteVerifiedUser,loginUser,AddCourse,getCourse,getCoursebyId,AddDetailedCourse,deleteDetailedCourse,toggleStatusCourse,addFavoriteUser,getFavoriteUser,deleteFavoriteUser,updateCourse,GetLessonById,UpdateLessonById,getCourseUser,getCoursebyIdUser } = adminController(dependencies);
    const router = Router();
    router.route("/login").post(loginAdmin);
    router.route("/addUser").post(addVerifiedUser);
    router.route("/getUsers").get(getVerifiedUsers);
    router.route("/deleteUser/:id").delete(DeleteVerifiedUser);
    
    
    // user section 
    router.route("/userlogin").post(loginUser);
    router.route("/addFavorite").post(addFavoriteUser);
    router.route("/getFavorite/:id").get(getFavoriteUser); 
    router.route("/deleteFavorite/:id").delete(deleteFavoriteUser);
    router.route("/getCourse").get(authMiddleware,getCourseUser);
    router.route("/getCourseById/:id").get(authMiddleware,getCoursebyIdUser);
    
    
    
    router.route("/getCourseAdmin").get(getCourse);
    router.route("/getCourseByIdAdmin/:id").get(getCoursebyId);
    
    router.route("/addCourse").post(AddCourse);
    router.route("/status/:id").patch(toggleStatusCourse);
    router.route("/updateCourse/:id").put(updateCourse);


    router.route("/addLesson").post(AddDetailedCourse);
    router.route("/getLessonById/:id").get(GetLessonById);
    router.route("/updateLesson/:id").put(UpdateLessonById);
    router.route("/deleteLesson/:id").delete(deleteDetailedCourse);



  

    return router;
};
