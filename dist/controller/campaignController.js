import campaignModel from "../model/campaignModel.js";
import { z } from "zod";
const CampaignSchema = z.object({
    title: z.string().min(2, "Minimum it should be of 2 character!"),
    image: z.string(),
    description: z.string(),
    link: z.string(),
    category: z.string()
});
export const CreateCampaign = async (req, res) => {
    try {
        const { title, image, description, link, category } = CampaignSchema.parse(req.body);
        // @ts-ignore
        const userId = req.userId;
        const response = await campaignModel.create({
            title: title,
            userId: userId,
            image: image,
            description: description,
            link: link,
            category: category
        });
        res.status(200).json({
            success: true,
            response: response,
            message: 'New Campaign Created Successfully!'
        });
    }
    catch (e) {
        console.error('Error sending email:', e);
        res.status(500).json({ success: false, message: 'Failed to send message' });
    }
};
export const getAllCampaign = async (req, res) => {
    try {
        const response = await campaignModel.find({});
        res.status(200).json({
            success: true,
            response: response,
            message: 'Fetched all Data Successfully!'
        });
    }
    catch (e) {
        console.error('Error sending email:', e);
        res.status(500).json({ success: false, message: 'Failed to send message' });
    }
};
//# sourceMappingURL=campaignController.js.map