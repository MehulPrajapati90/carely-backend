import chatModel from "../model/chatModel.js";

export const createInitialChat = async (userId: any) => {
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


export const checkChatWithTitle = async(userId: any, title: any)=>{
  const newchatCheck = await chatModel.findOne({userId: userId, title: title});
  return newchatCheck;
}

export const initialChatWithTitle = async(userId: any, title: any)=>{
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
}