import { Resume, IResume } from "../models/resume.model";
import { Types } from "mongoose";

export class ResumeRepository {
  async create(data: Partial<IResume>): Promise<IResume> {
    const resume = new Resume(data);
    return resume.save();
  }

  async findByUser(userId: string): Promise<IResume[]> {
    return Resume.find({ user: new Types.ObjectId(userId) })
      .sort({ version: -1 }) // Latest version first
      .exec();
  }

  async getLatestVersionNumber(userId: string): Promise<number> {
    const latest = await Resume.findOne({ user: new Types.ObjectId(userId) })
      .sort({ version: -1 })
      .select("version")
      .exec();
    return latest ? latest.version : 0;
  }

  async findByIdAndUser(id: string, userId: string): Promise<IResume | null> {
    return Resume.findOne({ _id: id, user: userId }).exec();
  }

  async deleteByIdAndUser(id: string, userId: string): Promise<IResume | null> {
    return Resume.findOneAndDelete({ _id: id, user: userId }).exec();
  }
}

export const resumeRepository = new ResumeRepository();
