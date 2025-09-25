import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import userRouter from "./route/userRoutes.js";
import connectDataBase from "./config/db.js";
import axios from "axios";
import chatRouter from "./route/chatRoutes.js";
import mailRouter from "./route/mailRouter.js";
import CampaignRouter from "./route/campaignRouter.js";
import imageRouter from "./route/imageRouter.js";
// @ts-ignore
import dataRouter from "./route/dataRoutes.js";
dotenv.config();
const app = express();
const port = process.env.PORT;
app.use(cors({
    origin: ['http://localhost:5000', 'https://endearing-sundae-d49006.netlify.app'],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
}));
app.use(cookieParser());
app.use(express.json());
app.use('/api/v1/user', userRouter);
app.use('/api/v1/chat', chatRouter);
app.use('/api/v1/mail', mailRouter);
app.use('/api/v1/campaign', CampaignRouter);
app.use('/api/v1/image', imageRouter);
app.use('/api/v1/data', dataRouter);
app.get("/keep-alive", (req, res) => {
    res.json({
        success: true
    });
});
const keepAlive = async () => {
    try {
        const { data } = await axios.get(`${process.env.BACKEND_URL}/keep-alive`);
    }
    catch (e) {
        console.log('Keep-ALive Ping Failed', e);
    }
};
if (process.env.BACKEND_URL) {
    setInterval(keepAlive, 1000 * 14 * 60);
}
const connection = async () => {
    await connectDataBase();
    app.listen(port, () => {
        console.log(`http://localhost:${port}`);
    });
};
connection();
//# sourceMappingURL=index.js.map