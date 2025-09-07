import { Router } from "express";
import { userMiddleware } from "../middleware/userMiddleware.js";
import { adminMiddleware } from "../middleware/adminMiddleware.js";
import { upload } from "../controller/imageController.js";
import multer from "multer";
const uploadImageMiddleware = multer();
const imageRouter = Router();
imageRouter.post('/upload', uploadImageMiddleware.single('image'), userMiddleware, adminMiddleware, upload);
export default imageRouter;
//# sourceMappingURL=imageRouter.js.map