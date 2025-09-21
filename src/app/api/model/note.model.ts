import mongoose, { Schema } from "mongoose";

const noteSchema = new Schema({
    userId: {
        type: String
    },
    tag: {
        type: String
    },
    note: {
        type: String
    }
},{ timestamps: true });

export const noteModel = mongoose.models.Note || mongoose.model("Note", noteSchema);