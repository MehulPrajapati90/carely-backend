import { model, Schema, Types } from "mongoose";
const campaignSchema = new Schema({
    title: { type: String, required: true },
    userId: { type: Schema.Types.ObjectId },
    image: { type: String },
    description: { type: String, required: true },
    link: { type: String, required: true },
    category: { type: String },
    createdAt: { type: Date, default: Date.now }
}, {
    timestamps: true
});
const campaignModel = model('campaign', campaignSchema);
export default campaignModel;
//# sourceMappingURL=campaignModel.js.map