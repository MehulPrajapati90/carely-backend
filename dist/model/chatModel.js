import { model, Schema } from "mongoose";
const chatSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: "user",
    },
    title: {
        type: String,
        required: true,
        unique: true,
        default: 'general',
        trim: true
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
const chatModel = model('chat', chatSchema);
export default chatModel;
//# sourceMappingURL=chatModel.js.map