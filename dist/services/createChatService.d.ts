export declare const createInitialChat: (userId: any) => Promise<import("mongoose").Document<unknown, {}, {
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
}>;
export declare const checkChatWithTitle: (userId: any, title: any) => Promise<(import("mongoose").Document<unknown, {}, {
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
}) | null>;
export declare const initialChatWithTitle: (userId: any, title: any) => Promise<import("mongoose").Document<unknown, {}, {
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
}>;
//# sourceMappingURL=createChatService.d.ts.map