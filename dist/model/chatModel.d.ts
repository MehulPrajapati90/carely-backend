import { Schema } from "mongoose";
declare const chatModel: import("mongoose").Model<{
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    title: string;
    chatHistory: import("mongoose").Types.DocumentArray<{
        role: "model" | "user";
        parts: import("mongoose").Types.DocumentArray<{
            text: string;
            _id?: unknown;
        }, import("mongoose").Types.Subdocument<import("bson").ObjectId, any, {
            text: string;
            _id?: unknown;
        }> & {
            text: string;
            _id?: unknown;
        }>;
        timestamp: NativeDate;
        _id?: unknown;
    }, import("mongoose").Types.Subdocument<import("bson").ObjectId, any, {
        role: "model" | "user";
        parts: import("mongoose").Types.DocumentArray<{
            text: string;
            _id?: unknown;
        }, import("mongoose").Types.Subdocument<import("bson").ObjectId, any, {
            text: string;
            _id?: unknown;
        }> & {
            text: string;
            _id?: unknown;
        }>;
        timestamp: NativeDate;
        _id?: unknown;
    }> & {
        role: "model" | "user";
        parts: import("mongoose").Types.DocumentArray<{
            text: string;
            _id?: unknown;
        }, import("mongoose").Types.Subdocument<import("bson").ObjectId, any, {
            text: string;
            _id?: unknown;
        }> & {
            text: string;
            _id?: unknown;
        }>;
        timestamp: NativeDate;
        _id?: unknown;
    }>;
    userId?: import("mongoose").Types.ObjectId | null;
}, {}, {}, {}, import("mongoose").Document<unknown, {}, {
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    title: string;
    chatHistory: import("mongoose").Types.DocumentArray<{
        role: "model" | "user";
        parts: import("mongoose").Types.DocumentArray<{
            text: string;
            _id?: unknown;
        }, import("mongoose").Types.Subdocument<import("bson").ObjectId, any, {
            text: string;
            _id?: unknown;
        }> & {
            text: string;
            _id?: unknown;
        }>;
        timestamp: NativeDate;
        _id?: unknown;
    }, import("mongoose").Types.Subdocument<import("bson").ObjectId, any, {
        role: "model" | "user";
        parts: import("mongoose").Types.DocumentArray<{
            text: string;
            _id?: unknown;
        }, import("mongoose").Types.Subdocument<import("bson").ObjectId, any, {
            text: string;
            _id?: unknown;
        }> & {
            text: string;
            _id?: unknown;
        }>;
        timestamp: NativeDate;
        _id?: unknown;
    }> & {
        role: "model" | "user";
        parts: import("mongoose").Types.DocumentArray<{
            text: string;
            _id?: unknown;
        }, import("mongoose").Types.Subdocument<import("bson").ObjectId, any, {
            text: string;
            _id?: unknown;
        }> & {
            text: string;
            _id?: unknown;
        }>;
        timestamp: NativeDate;
        _id?: unknown;
    }>;
    userId?: import("mongoose").Types.ObjectId | null;
}, {}, {
    timestamps: true;
}> & {
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    title: string;
    chatHistory: import("mongoose").Types.DocumentArray<{
        role: "model" | "user";
        parts: import("mongoose").Types.DocumentArray<{
            text: string;
            _id?: unknown;
        }, import("mongoose").Types.Subdocument<import("bson").ObjectId, any, {
            text: string;
            _id?: unknown;
        }> & {
            text: string;
            _id?: unknown;
        }>;
        timestamp: NativeDate;
        _id?: unknown;
    }, import("mongoose").Types.Subdocument<import("bson").ObjectId, any, {
        role: "model" | "user";
        parts: import("mongoose").Types.DocumentArray<{
            text: string;
            _id?: unknown;
        }, import("mongoose").Types.Subdocument<import("bson").ObjectId, any, {
            text: string;
            _id?: unknown;
        }> & {
            text: string;
            _id?: unknown;
        }>;
        timestamp: NativeDate;
        _id?: unknown;
    }> & {
        role: "model" | "user";
        parts: import("mongoose").Types.DocumentArray<{
            text: string;
            _id?: unknown;
        }, import("mongoose").Types.Subdocument<import("bson").ObjectId, any, {
            text: string;
            _id?: unknown;
        }> & {
            text: string;
            _id?: unknown;
        }>;
        timestamp: NativeDate;
        _id?: unknown;
    }>;
    userId?: import("mongoose").Types.ObjectId | null;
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
    title: string;
    chatHistory: import("mongoose").Types.DocumentArray<{
        role: "model" | "user";
        parts: import("mongoose").Types.DocumentArray<{
            text: string;
            _id?: unknown;
        }, import("mongoose").Types.Subdocument<import("bson").ObjectId, any, {
            text: string;
            _id?: unknown;
        }> & {
            text: string;
            _id?: unknown;
        }>;
        timestamp: NativeDate;
        _id?: unknown;
    }, import("mongoose").Types.Subdocument<import("bson").ObjectId, any, {
        role: "model" | "user";
        parts: import("mongoose").Types.DocumentArray<{
            text: string;
            _id?: unknown;
        }, import("mongoose").Types.Subdocument<import("bson").ObjectId, any, {
            text: string;
            _id?: unknown;
        }> & {
            text: string;
            _id?: unknown;
        }>;
        timestamp: NativeDate;
        _id?: unknown;
    }> & {
        role: "model" | "user";
        parts: import("mongoose").Types.DocumentArray<{
            text: string;
            _id?: unknown;
        }, import("mongoose").Types.Subdocument<import("bson").ObjectId, any, {
            text: string;
            _id?: unknown;
        }> & {
            text: string;
            _id?: unknown;
        }>;
        timestamp: NativeDate;
        _id?: unknown;
    }>;
    userId?: import("mongoose").Types.ObjectId | null;
}, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<{
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    title: string;
    chatHistory: import("mongoose").Types.DocumentArray<{
        role: "model" | "user";
        parts: import("mongoose").Types.DocumentArray<{
            text: string;
            _id?: unknown;
        }, import("mongoose").Types.Subdocument<import("bson").ObjectId, any, {
            text: string;
            _id?: unknown;
        }> & {
            text: string;
            _id?: unknown;
        }>;
        timestamp: NativeDate;
        _id?: unknown;
    }, import("mongoose").Types.Subdocument<import("bson").ObjectId, any, {
        role: "model" | "user";
        parts: import("mongoose").Types.DocumentArray<{
            text: string;
            _id?: unknown;
        }, import("mongoose").Types.Subdocument<import("bson").ObjectId, any, {
            text: string;
            _id?: unknown;
        }> & {
            text: string;
            _id?: unknown;
        }>;
        timestamp: NativeDate;
        _id?: unknown;
    }> & {
        role: "model" | "user";
        parts: import("mongoose").Types.DocumentArray<{
            text: string;
            _id?: unknown;
        }, import("mongoose").Types.Subdocument<import("bson").ObjectId, any, {
            text: string;
            _id?: unknown;
        }> & {
            text: string;
            _id?: unknown;
        }>;
        timestamp: NativeDate;
        _id?: unknown;
    }>;
    userId?: import("mongoose").Types.ObjectId | null;
}>, {}, import("mongoose").ResolveSchemaOptions<{
    timestamps: true;
}>> & import("mongoose").FlatRecord<{
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    title: string;
    chatHistory: import("mongoose").Types.DocumentArray<{
        role: "model" | "user";
        parts: import("mongoose").Types.DocumentArray<{
            text: string;
            _id?: unknown;
        }, import("mongoose").Types.Subdocument<import("bson").ObjectId, any, {
            text: string;
            _id?: unknown;
        }> & {
            text: string;
            _id?: unknown;
        }>;
        timestamp: NativeDate;
        _id?: unknown;
    }, import("mongoose").Types.Subdocument<import("bson").ObjectId, any, {
        role: "model" | "user";
        parts: import("mongoose").Types.DocumentArray<{
            text: string;
            _id?: unknown;
        }, import("mongoose").Types.Subdocument<import("bson").ObjectId, any, {
            text: string;
            _id?: unknown;
        }> & {
            text: string;
            _id?: unknown;
        }>;
        timestamp: NativeDate;
        _id?: unknown;
    }> & {
        role: "model" | "user";
        parts: import("mongoose").Types.DocumentArray<{
            text: string;
            _id?: unknown;
        }, import("mongoose").Types.Subdocument<import("bson").ObjectId, any, {
            text: string;
            _id?: unknown;
        }> & {
            text: string;
            _id?: unknown;
        }>;
        timestamp: NativeDate;
        _id?: unknown;
    }>;
    userId?: import("mongoose").Types.ObjectId | null;
}> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>>;
export default chatModel;
//# sourceMappingURL=chatModel.d.ts.map