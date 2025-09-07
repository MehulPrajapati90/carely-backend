import chatModel from "../model/chatModel.js";
import { initialChatWithTitle } from "../services/createChatService.js";
import { generateEmbedding } from "../services/embeddingService.js";
import { pineconeSearch } from "../services/pineconeService.js";
import { transformQuery, responseQuery, enhancePrompt } from "../services/responseQuery.js";
import { z } from "zod";
const ChatBoxSchema = z.object({
    title: z.string().min(2, "Minimum 2 character should be there!"),
    chat: z.string().min(2, "Minimum 2 character should be there!"),
});
const ChatTitleSchema = z.object({
    title: z.string().min(2, "Minimum 2 character should be there!"),
});
const ChatQuerySchema = z.object({
    question: z.string().min(2, "Minimum 2 character should be there!"),
});
export const chatBox = async (req, res) => {
    try {
        const { chat, title } = ChatBoxSchema.parse(req.body);
        // @ts-ignore
        const userId = req.userId;
        const enhancedQuery = chat;
        const queryVector = await generateEmbedding(enhancedQuery);
        const pineconeSearchResponse = await pineconeSearch(queryVector);
        const enhancedQueryResponse = await responseQuery(enhancedQuery, pineconeSearchResponse, title, userId);
        res.status(200).json({
            success: true,
            message: "Response get Successfully",
            response: enhancedQueryResponse,
        });
    }
    catch (e) {
        console.log("Error", e);
        res.status(500).json({
            success: false,
            message: "Internal Server Error",
            e,
        });
    }
};
export const chatData = async (req, res) => {
    try {
        // @ts-ignore
        const userId = req.userId;
        const chatdata = await chatModel.find({ userId: userId });
        res.status(200).json({
            success: true,
            message: "Response Successfully",
            response: chatdata,
        });
    }
    catch (e) {
        console.log("Error", e);
        res.status(500).json({
            success: false,
            message: "Internal Server Error",
            e,
        });
    }
};
export const chatGet = async (req, res) => {
    try {
        // @ts-ignore
        const userId = req.userId;
        const { title } = ChatTitleSchema.parse(req.query);
        const chatdata = await chatModel.find({ userId: userId, title: title });
        res.status(200).json({
            success: true,
            message: "Response Successfully",
            response: chatdata,
        });
    }
    catch (e) {
        console.log("Error", e);
        res.status(500).json({
            success: false,
            message: "Internal Server Error",
            e,
        });
    }
};
export const deleteChat = async (req, res) => {
    try {
        // @ts-ignore
        const userId = req.userId;
        const { title } = ChatTitleSchema.parse(req.query);
        const chatdata = await chatModel.deleteOne({ userId: userId, title: title });
        res.status(200).json({
            success: true,
            message: "Deleted Successfully",
            response: chatdata,
        });
    }
    catch (e) {
        console.log("Error", e);
        res.status(500).json({
            success: false,
            message: "Internal Server Error",
            e,
        });
    }
};
export const createNewChat = async (req, res) => {
    try {
        // @ts-ignore
        const userId = req.userId;
        const { title } = ChatTitleSchema.parse(req.body);
        const createChat = await initialChatWithTitle(userId, title);
        res.status(200).json({
            success: true,
            message: 'New Chat Created Successully!'
        });
    }
    catch (e) {
        res.status(500).json({
            success: false,
            message: "Internal Server Error",
            e,
        });
    }
};
export const enhanceQuery = async (req, res) => {
    try {
        const { question } = ChatQuerySchema.parse(req.query);
        const enhanceQuery = await enhancePrompt(question);
        res.status(200).json({
            success: true,
            message: "Query Enhanced Successfully!",
            response: enhanceQuery
        });
    }
    catch (e) {
        res.status(500).json({
            success: false,
            message: "Internal Server Error",
            e,
        });
    }
};
//# sourceMappingURL=chatController.js.map