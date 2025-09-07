import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";

import dotenv from "dotenv";
dotenv.config();

export const generateEmbedding = async(queries: any)=>{
      const embeddings = new GoogleGenerativeAIEmbeddings({
        apiKey: process.env.GEMINI_API_KEY || "",
        model: "text-embedding-004",
      });
    
      const queryVector = await embeddings.embedQuery(queries);
      return queryVector;
}