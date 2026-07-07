import mongoose, { Document, Schema, Model } from "mongoose";

export interface INote extends Document {
  _id: mongoose.Types.ObjectId;
  user: mongoose.Types.ObjectId;
  title: string;
  content: string; // Markdown content
  tags: string[];
  pinned: boolean;
  relatedQuestion?: mongoose.Types.ObjectId;
  relatedCompany?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const noteSchema = new Schema<INote>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
      default: "Untitled Note",
    },
    content: {
      type: String,
      default: "",
    },
    tags: [
      {
        type: String,
        trim: true,
      },
    ],
    pinned: {
      type: Boolean,
      default: false,
    },
    relatedQuestion: {
      type: Schema.Types.ObjectId,
      ref: "Question",
    },
    relatedCompany: {
      type: Schema.Types.ObjectId,
      ref: "Company",
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret: Record<string, unknown>) {
        delete ret.__v;
        return ret;
      },
    },
  }
);

// Indexes
noteSchema.index({ user: 1, updatedAt: -1 }); // Fast sorting for recent notes
noteSchema.index({ user: 1, pinned: -1, updatedAt: -1 }); // Sorting by pinned then recent
noteSchema.index({ title: "text", content: "text", tags: "text" }); // Full-text search for notes

export const Note: Model<INote> = mongoose.model<INote>("Note", noteSchema);
