import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { Pinecone } from "@pinecone-database/pinecone";
import dotenv from "dotenv";
dotenv.config();
export const pineconeSearch = async (queryVector) => {
    const pinecone = new Pinecone();
    const pineconeIndex = pinecone.Index(process.env.PINECONE_INDEX_NAME || "");
    const searchResults = await pineconeIndex.query({
        topK: 10,
        vector: queryVector,
        includeMetadata: true,
    });
    const context = searchResults.matches
        .map((match) => match?.metadata?.text)
        .join("\n\n---\n\n");
    return context;
};
//# sourceMappingURL=pineconeService.js.map