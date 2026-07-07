import mongoose, { Document, Schema, Model } from "mongoose";

export interface IQuestion extends Document {
  _id: mongoose.Types.ObjectId;
  title: string;
  slug: string;
  company: mongoose.Types.ObjectId;
  topic: string;
  difficulty: "Easy" | "Medium" | "Hard";
  description: string;
  hints?: string[];
  solution?: string;
  externalLink?: string;
  tags: string[];
  estimatedTime?: number; // in minutes
  createdAt: Date;
  updatedAt: Date;
}

const questionSchema = new Schema<IQuestion>(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      minlength: [3, "Title must be at least 3 characters"],
      maxlength: [150, "Title must be at most 150 characters"],
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    company: {
      type: Schema.Types.ObjectId,
      ref: "Company",
      required: true,
    },
    topic: {
      type: String,
      required: [true, "Topic is required"],
      trim: true,
    },
    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard"],
      required: true,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      minlength: [10, "Description must be at least 10 characters"],
    },
    hints: [
      {
        type: String,
        trim: true,
      },
    ],
    solution: {
      type: String,
    },
    externalLink: {
      type: String,
      trim: true,
    },
    tags: [
      {
        type: String,
        trim: true,
      },
    ],
    estimatedTime: {
      type: Number,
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
questionSchema.index({ company: 1 });
questionSchema.index({ difficulty: 1 });
questionSchema.index({ topic: 1 });
questionSchema.index({ tags: 1 });
questionSchema.index({ title: "text", topic: "text", tags: "text" });
questionSchema.index({ company: 1, difficulty: 1 });

export const Question: Model<IQuestion> = mongoose.model<IQuestion>(
  "Question",
  questionSchema
);
