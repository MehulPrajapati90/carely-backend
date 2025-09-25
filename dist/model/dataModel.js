import { model, Schema, Types } from "mongoose";
const dataSchema = new Schema({
    userId: {
        type: Types.ObjectId,
        ref: "user"
    },
    title: {
        type: String
    },
    description: {
        type: String,
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});
const DataModel = model('data-index', dataSchema);
export default DataModel;
//# sourceMappingURL=dataModel.js.map