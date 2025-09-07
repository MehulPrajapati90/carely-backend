import chatModel from "../model/chatModel.js";
export const createInitialChat = async (userId) => {
    const newchat = await chatModel.create({
        userId: userId,
        chatHistory: [
            {
                role: "model",
                parts: [
                    {
                        text: "Hello This General Chat, For Better Experience Switch to different options!",
                    },
                ],
            },
        ],
    });
    return newchat;
};
export const checkChatWithTitle = async (userId, title) => {
    const newchatCheck = await chatModel.findOne({ userId: userId, title: title });
    return newchatCheck;
};
export const initialChatWithTitle = async (userId, title) => {
    const newchat = await chatModel.create({
        userId: userId, title: title,
        chatHistory: [
            {
                role: 'model',
                parts: [
                    {
                        text: `Hello This BiblioSage, Ask any thing you want!`,
                    },
                ],
            },
        ],
    });
    return newchat;
};
//# sourceMappingURL=createChatService.js.map