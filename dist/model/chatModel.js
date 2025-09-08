import { model, Schema } from "mongoose";
const chatSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: "user",
    },
    title: {
        type: String,
        required: true,
        default: "general",
        trim: true,
    },
    chatHistory: {
        type: [
            {
                _id: false,
                role: {
                    type: String,
                    default: "user",
                    enum: ["user", "model"]
                },
                parts: [{
                        _id: false,
                        text: {
                            type: String,
                            default: "Hello! how can i help you?"
                        }
                    }],
                timestamp: {
                    type: Date,
                    default: Date.now
                }
            }
        ]
    }
}, {
    timestamps: true
});
chatSchema.index({ userId: 1, title: 1 }, { unique: true });
const chatModel = model('chat', chatSchema);
export default chatModel;
//# sourceMappingURL=chatModel.js.map