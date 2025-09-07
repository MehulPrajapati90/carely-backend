import chatModel from "../model/chatModel.js";
export const pushNewChat = async (title, role, userId, queries) => {
    const pushChat = await chatModel.updateOne({ userId: userId, title: title }, { $push: {
            chatHistory: {
                role: role,
                parts: [{ text: queries }],
                timestamp: new Date()
            }
        } });
};
//# sourceMappingURL=puchChatService.js.map