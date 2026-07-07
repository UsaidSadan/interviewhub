import mongoose, { Document, Schema, Model } from "mongoose";

export interface IInterview extends Document {
  _id: mongoose.Types.ObjectId;
  user: mongoose.Types.ObjectId;
  company?: string;
  type: "DSA" | "System Design" | "Behavioral" | "Frontend" | "Backend" | "Fullstack";
  date: Date;
  status: "scheduled" | "completed" | "cancelled";
  rating?: number;
  feedback?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const interviewSchema = new Schema<IInterview>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    company: {
      type: String,
      trim: true,
    },
    type: {
      type: String,
      enum: ["DSA", "System Design", "Behavioral", "Frontend", "Backend", "Fullstack"],
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: ["scheduled", "completed", "cancelled"],
      default: "scheduled",
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
    },
    feedback: {
      type: String,
      trim: true,
    },
    notes: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
interviewSchema.index({ user: 1, date: -1 });
interviewSchema.index({ user: 1, status: 1 });

export const Interview: Model<IInterview> = mongoose.model<IInterview>("Interview", interviewSchema);
