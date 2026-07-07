import mongoose, { Document, Schema, Model } from "mongoose";

/**
 * User document interface.
 * Extends Mongoose Document for type safety.
 */
export interface IUser extends Document {
  _id: mongoose.Types.ObjectId;
  name: string;
  email: string;
  password: string;
  avatar?: string;

  // Profile fields
  college?: string;
  cgpa?: number;
  skills?: string[];
  github?: string;
  linkedin?: string;
  portfolio?: string;
  bio?: string;
  targetCompanies?: string[];

  // Auth fields
  role: "user" | "admin";
  isVerified: boolean;
  refreshTokens: string[];
  verificationToken?: string;
  verificationTokenExpiry?: Date;
  resetPasswordToken?: string;
  resetPasswordExpiry?: Date;

  createdAt: Date;
  updatedAt: Date;
}

/**
 * Safe user type — excludes sensitive fields.
 * Used when returning user data in API responses.
 */
export type SafeUser = Omit<
  IUser,
  | "password"
  | "refreshTokens"
  | "verificationToken"
  | "verificationTokenExpiry"
  | "resetPasswordToken"
  | "resetPasswordExpiry"
>;

const userSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: [2, "Name must be at least 2 characters"],
      maxlength: [50, "Name must be at most 50 characters"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please provide a valid email"],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [8, "Password must be at least 8 characters"],
      select: false, // Never include password in queries by default
    },
    avatar: {
      type: String,
      default: undefined,
    },

    // Profile
    college: { type: String, trim: true },
    cgpa: { type: Number, min: 0, max: 10 },
    skills: [{ type: String, trim: true }],
    github: { type: String, trim: true },
    linkedin: { type: String, trim: true },
    portfolio: { type: String, trim: true },
    bio: { type: String, trim: true, maxlength: 500 },
    targetCompanies: [{ type: String, trim: true }],

    // Auth
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    refreshTokens: {
      type: [String],
      select: false, // Never include in queries by default
    },
    verificationToken: {
      type: String,
      select: false,
    },
    verificationTokenExpiry: {
      type: Date,
      select: false,
    },
    resetPasswordToken: {
      type: String,
      select: false,
    },
    resetPasswordExpiry: {
      type: Date,
      select: false,
    },
  },
  {
    timestamps: true,
    toJSON: {
      // Strip sensitive fields when serializing to JSON
      transform(_doc, ret: Record<string, unknown>) {
        delete ret.password;
        delete ret.refreshTokens;
        delete ret.verificationToken;
        delete ret.verificationTokenExpiry;
        delete ret.resetPasswordToken;
        delete ret.resetPasswordExpiry;
        delete ret.__v;
        return ret;
      },
    },
  }
);

// Indexes for common queries
userSchema.index({ verificationToken: 1 });
userSchema.index({ resetPasswordToken: 1 });

export const User: Model<IUser> = mongoose.model<IUser>("User", userSchema);
