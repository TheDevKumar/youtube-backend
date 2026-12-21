import { Router } from "express";
import { loginUser, 
    logoutUser, 
    refreshAccessToken, 
    registerUser , 
    changeCurrentPassword, 
    getCurrentUser, 
    updateAccountDetails , 
    updateUserAvatar, 
    updateUserCoverImage} from "../controllers/user.controller.js";
import {upload} from "../middlewares/multer.middleware.js"
import { verifyJWT } from "../middlewares/auth.middleware.js";
const router = Router()

router.route("/register").post(
    upload.fields([
        {
            name: "avatar",
            maxCount: 1
        },
        {
            name: "coverImage", 
            maxCount: 1
        }
    ])
    ,registerUser)

    router.route("/login").post(loginUser)

    router.route("/logout").post(verifyJWT , logoutUser)
    router.route("/refresh-access-token").post(refreshAccessToken)
    router.route("/changePassword").patch(changeCurrentPassword)
    router.route("/getInfo").get(getCurrentUser)
    router.route("/updateAccountDetails").patch(updateAccountDetails)
    router.route("/updateAvatar").patch(upload.single("avatar") , updateUserAvatar)
    router.route("/updateCoverImage").patch(upload.single("coverImage") , updateUserCoverImage)


export default router