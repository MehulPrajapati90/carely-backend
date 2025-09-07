import express from "express";
import { mailSender } from "../controller/mailController.js";
const mailRouter = express.Router();
mailRouter.post("/send", mailSender);
export default mailRouter;
//# sourceMappingURL=mailRouter.js.map