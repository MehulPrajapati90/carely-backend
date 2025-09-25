import type { Request, Response } from "express";
import { Document } from "@langchain/core/documents";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { Pinecone } from "@pinecone-database/pinecone";
import { PineconeStore } from "@langchain/pinecone";
import { z } from "zod";
import * as dotenv from "dotenv";
import DataModel from "../model/dataModel.js";
dotenv.config();

const CreateIndexSchema = z.object({
    title: z.string(),
    description: z.string(),
    data: z.string()
})

type CreateIndexInput = z.infer<typeof CreateIndexSchema>

export const CreateIndex = async (req: Request, res: Response) => {
    try {
        const { title, description, data }: CreateIndexInput = CreateIndexSchema.parse(req.body);
        // @ts-ignore
        const userId = req.userId;

        const rawDocs = [
            new Document({
                pageContent: data,
                metadata: { source: "frontend-input" },
            }),
        ];

        const textSplitter = new RecursiveCharacterTextSplitter({
            chunkSize: 1000,
            chunkOverlap: 200,
        });
        const chunkedDocs = await textSplitter.splitDocuments(rawDocs);

        const embeddings = new GoogleGenerativeAIEmbeddings({
            apiKey: process.env.GEMINI_API_KEY || "",
            model: "text-embedding-004",
        });

        const pinecone = new Pinecone();
        const pineconeIndex = pinecone.Index(process.env.PINECONE_INDEX_NAME || "");

        await PineconeStore.fromDocuments(chunkedDocs, embeddings, {
            pineconeIndex,
            maxConcurrency: 5,
        });

        const saveAdmintoDataDB = await DataModel.create({
            userId: userId,
            title: title,
            description: description
        })

        res.status(200).json({
            success: true,
            message: "Index Created Sucessfully!"
        })
    } catch (e) {
        console.log(e);
        res.status(500).json({ success: false, message: 'Failed to Create Index' });
    }
} 