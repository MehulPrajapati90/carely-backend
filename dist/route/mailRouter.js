import express from "express";
import { mailSenderContact, mailSupport } from "../controller/mailController.js";
const mailRouter = express.Router();
mailRouter.post("/send", mailSenderContact);
mailRouter.post("/send/support", mailSupport);
export default mailRouter;
//# sourceMappingURL=mailRouter.js.map