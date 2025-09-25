import { Router } from "express";
import { CreateIndex } from "../controller/dataController.js";
import { userMiddleware } from "../middleware/userMiddleware.js";
import { adminMiddleware } from "../middleware/adminMiddleware.js";
const dataRouter = Router();
dataRouter.post('/create-index', userMiddleware, adminMiddleware, CreateIndex);
export default dataRouter;
//# sourceMappingURL=dataRoutes.js.map