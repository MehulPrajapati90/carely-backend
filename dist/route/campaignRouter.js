import { Router } from "express";
import { userMiddleware } from "../middleware/userMiddleware.js";
import { adminMiddleware } from "../middleware/adminMiddleware.js";
import { CreateCampaign, getAllCampaign } from "../controller/campaignController.js";
const CampaignRouter = Router();
CampaignRouter.get('/get', userMiddleware, getAllCampaign);
CampaignRouter.post('/create', userMiddleware, adminMiddleware, CreateCampaign);
export default CampaignRouter;
//# sourceMappingURL=campaignRouter.js.map