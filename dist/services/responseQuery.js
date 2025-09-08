import { GoogleGenAI } from "@google/genai";
import { pushNewChat } from "./puchChatService.js";
import { checkChatWithTitle, createInitialChat, initialChatWithTitle } from "./createChatService.js";
import chatModel from "../model/chatModel.js";
import dotenv from "dotenv";
dotenv.config();
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });
export const transformQuery = async (question, userId, title) => {
    const chatdata = await chatModel.findOne({
        userId: userId, title: title
    });
    const response = await ai.models.generateContent({
        model: "gemini-2.0-flash",
        contents: chatdata?.chatHistory || [],
        config: {
            systemInstruction: `You are a query rewriting expert. Based on the provided chat history, rephrase the "Follow Up user Question" into a complete, standalone question that can be understood without the chat history.
      Only output the rewritten question and nothing else.
      `,
        },
    });
    return response.text;
};
export const responseQuery = async (queries, context, title, userId) => {
    try {
        // First check if chat exists
        const chatExist = await checkChatWithTitle(userId, title);
        if (!chatExist) {
            await initialChatWithTitle(userId, title);
        }
        // Push user message
        await pushNewChat(title, "user", userId, queries);
        // Get chat history
        const chatdata = await chatModel.findOne({
            userId: userId,
            title: title
        });
        // Ensure contents is never empty
        const contents = chatdata?.chatHistory?.length ? chatdata.chatHistory : [{
                role: "user",
                parts: [{ text: queries }]
            }];
        const response = await ai.models.generateContent({
            model: "gemini-2.0-flash",
            contents: contents,
            config: {
                systemInstruction: `You have to behave like an Expert Biologist, having a lot of knowledge.
        You will be given a context of relevant information and a user question.
        Your task is to answer the user's question based on the provided context.
        If the answer is not in the context, you should use your general knowledge or, you must say "I could not find the answer, may be I did not have a proper context!."
        Keep your answers clear, concise, and educational, but remember when giving the answer do not include any indentation or styling...it should be plane and it should always be in a paragraph long or short doesn't matter, If Some some one ask for some medicine, if you know you can tell the user but if not Always say ' For now you should Prefer, some Health Expert! '.
        Context: ${context}`,
            },
        });
        // Push model response
        await pushNewChat(title, "model", userId, response.text);
        return response.text;
    }
    catch (error) {
        console.error("Error in responseQuery:", error);
        throw error;
    }
};
export const enhancePrompt = async (query) => {
    const response = await ai.models.generateContent({
        model: "gemini-2.0-flash",
        contents: query,
        config: {
            systemInstruction: `You are a proffessional prompt Enhancer, enhance the promt like a proffessional but it should be short, the version you will return should not include any indentation or styling, the enhanced one should be plane & simple.`
        },
    });
    return response.text;
};
//# sourceMappingURL=responseQuery.js.map