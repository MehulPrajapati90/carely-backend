import express, { Router } from "express";
import { userMiddleware } from "../middleware/userMiddleware.js";
import { chatBox, chatGet, chatData, deleteChat, createNewChat, enhanceQuery } from "../controller/chatController.js";
const chatRouter = Router();
chatRouter.post('/boxchat', userMiddleware, chatBox);
chatRouter.post('/create', userMiddleware, createNewChat);
chatRouter.get('/getchat', userMiddleware, chatGet);
chatRouter.get('/data', userMiddleware, chatData);
chatRouter.delete('/deletechat', userMiddleware, deleteChat);
chatRouter.get('/enhance', userMiddleware, enhanceQuery);
export default chatRouter;
//# sourceMappingURL=chatRoutes.js.map