import mongoose, { Document, Schema, Model } from "mongoose";

export interface IProgress extends Document {
  _id: mongoose.Types.ObjectId;
  user: mongoose.Types.ObjectId;
  question: mongoose.Types.ObjectId;
  solved: boolean;
  bookmarked: boolean;
  personalNotes?: string;
  solvedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const progressSchema = new Schema<IProgress>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    question: {
      type: Schema.Types.ObjectId,
      ref: "Question",
      required: true,
    },
    solved: {
      type: Boolean,
      default: false,
    },
    bookmarked: {
      type: Boolean,
      default: false,
    },
    personalNotes: {
      type: String,
      trim: true,
    },
    solvedAt: {
      type: Date,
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

// Add compound indexes for faster lookups
progressSchema.index({ user: 1, question: 1 }, { unique: true });
progressSchema.index({ user: 1, solved: 1 });
progressSchema.index({ user: 1, bookmarked: 1 });

export const Progress: Model<IProgress> = mongoose.model<IProgress>(
  "Progress",
  progressSchema
);
