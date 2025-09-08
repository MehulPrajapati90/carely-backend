import { Schema, Types } from "mongoose";
declare const campaignModel: import("mongoose").Model<{
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    createdAt: NativeDate;
    link: string;
    description: string;
    title: string;
    userId?: Types.ObjectId | null;
    image?: string | null;
    category?: string | null;
}, {}, {}, {}, import("mongoose").Document<unknown, {}, {
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    createdAt: NativeDate;
    link: string;
    description: string;
    title: string;
    userId?: Types.ObjectId | null;
    image?: string | null;
    category?: string | null;
}, {}, {
    timestamps: true;
}> & {
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    createdAt: NativeDate;
    link: string;
    description: string;
    title: string;
    userId?: Types.ObjectId | null;
    image?: string | null;
    category?: string | null;
} & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, Schema<any, import("mongoose").Model<any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    createdAt: NativeDate;
    link: string;
    description: string;
    title: string;
    userId?: Types.ObjectId | null;
    image?: string | null;
    category?: string | null;
}, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<{
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    createdAt: NativeDate;
    link: string;
    description: string;
    title: string;
    userId?: Types.ObjectId | null;
    image?: string | null;
    category?: string | null;
}>, {}, import("mongoose").ResolveSchemaOptions<{
    timestamps: true;
}>> & import("mongoose").FlatRecord<{
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    createdAt: NativeDate;
    link: string;
    description: string;
    title: string;
    userId?: Types.ObjectId | null;
    image?: string | null;
    category?: string | null;
}> & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>>;
export default campaignModel;
//# sourceMappingURL=campaignModel.d.ts.map