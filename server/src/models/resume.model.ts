import mongoose, { Document, Schema, Model } from "mongoose";

export interface IResume extends Document {
  _id: mongoose.Types.ObjectId;
  user: mongoose.Types.ObjectId;
  originalName: string;
  fileUrl: string;
  publicId: string;
  version: number;
  uploadedAt: Date;
}

const resumeSchema = new Schema<IResume>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    originalName: {
      type: String,
      required: true,
      trim: true,
    },
    fileUrl: {
      type: String,
      required: true,
    },
    publicId: {
      type: String,
      required: true,
    },
    version: {
      type: Number,
      default: 1,
    },
  },
  {
    timestamps: { createdAt: "uploadedAt", updatedAt: false },
    toJSON: {
      transform(_doc, ret: Record<string, unknown>) {
        delete ret.__v;
        return ret;
      },
    },
  }
);

// Indexes
resumeSchema.index({ user: 1, version: -1 });

export const Resume: Model<IResume> = mongoose.model<IResume>("Resume", resumeSchema);
