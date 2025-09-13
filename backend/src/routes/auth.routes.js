import express from "express";
import authControllers from "../controllers/auth.controllers.js"
import authMiddleware from "../middlewares/auth.middleware.js"
import validateUser from "../middlewares/validate.middleware.js";

const router = express.Router()


router.route("/register").post(validateUser , authControllers.registerUser)

router.route("/login").post(authControllers.loginUser)

router.route("/logout").get(authControllers.logoutUser)

router.route("/changePassword").patch(authMiddleware, authControllers.changePassword)

export default router;