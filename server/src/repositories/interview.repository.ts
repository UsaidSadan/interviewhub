import { Interview, IInterview } from "../models/interview.model";

export class InterviewRepository {
  async create(data: Partial<IInterview>): Promise<IInterview> {
    const interview = new Interview(data);
    return interview.save();
  }

  async findByUser(userId: string): Promise<IInterview[]> {
    return Interview.find({ user: userId }).sort({ date: -1 }).exec();
  }

  async getUpcomingInterviews(userId: string): Promise<IInterview[]> {
    return Interview.find({ 
        user: userId, 
        status: "scheduled",
        date: { $gte: new Date() }
      })
      .sort({ date: 1 })
      .limit(5)
      .exec();
  }

  async findById(id: string): Promise<IInterview | null> {
    return Interview.findById(id).exec();
  }

  async updateById(id: string, data: Partial<IInterview>): Promise<IInterview | null> {
    return Interview.findByIdAndUpdate(id, { $set: data }, { new: true }).exec();
  }

  async deleteById(id: string): Promise<IInterview | null> {
    return Interview.findByIdAndDelete(id).exec();
  }
}

export const interviewRepository = new InterviewRepository();
