import { Schema } from "mongoose";
declare const userModel: import("mongoose").Model<{
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    userName: string;
    emailId: string;
    role: "user" | "admin";
    disable: boolean;
    password: string;
    profileImage?: string | null;
}, {}, {}, {}, import("mongoose").Document<unknown, {}, {
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    userName: string;
    emailId: string;
    role: "user" | "admin";
    disable: boolean;
    password: string;
    profileImage?: string | null;
}, {}, {
    timestamps: true;
}> & {
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    userName: string;
    emailId: string;
    role: "user" | "admin";
    disable: boolean;
    password: string;
    profileImage?: string | null;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, Schema<any, import("mongoose").Model<any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    userName: string;
    emailId: string;
    role: "user" | "admin";
    disable: boolean;
    password: string;
    profileImage?: string | null;
}, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<{
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    userName: string;
    emailId: string;
    role: "user" | "admin";
    disable: boolean;
    password: string;
    profileImage?: string | null;
}>, {}, import("mongoose").ResolveSchemaOptions<{
    timestamps: true;
}>> & import("mongoose").FlatRecord<{
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    userName: string;
    emailId: string;
    role: "user" | "admin";
    disable: boolean;
    password: string;
    profileImage?: string | null;
}> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>>;
export default userModel;
//# sourceMappingURL=userModel.d.ts.map