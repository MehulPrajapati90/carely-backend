import { model, Schema } from "mongoose";
const campaignSchema = new Schema({
    title: { type: String, required: true },
    image: { type: String },
    description: { type: String, required: true },
    link: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
}, {
    timestamps: true
});
const campaignModel = model('campaign', campaignSchema);
export default campaignModel;
//# sourceMappingURL=campaignModel.js.map