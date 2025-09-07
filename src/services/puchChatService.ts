import chatModel from "../model/chatModel.js";

export const pushNewChat = async(title: any, role: any, userId: any, queries: any)=>{

    const pushChat = await chatModel.updateOne(
        { userId: userId, title: title },
        { $push: {
          chatHistory: {
            role: role,
            parts: [{ text: queries }],
            timestamp: new Date()
          }
        }}
    );
}