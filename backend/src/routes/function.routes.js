import express from "express"
import funcControllers from "../controllers/func.controllers.js";
import upload from "../middlewares/multer.middleware.js";

const router = express.Router()

router.route("/extract").post( upload.array("files") , funcControllers.CheckImages)
router.route("/submit").post(funcControllers.UploadOnDb)
router.route("/download-excel").post(funcControllers.CustomExcelFile)

export default router;