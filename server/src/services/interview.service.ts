import { interviewRepository } from "../repositories/interview.repository";
import { IInterview } from "../models/interview.model";
import { ApiError } from "../utils/ApiError";

export class InterviewService {
  async createInterview(userId: string, data: Partial<IInterview>): Promise<IInterview> {
    return interviewRepository.create({ ...data, user: userId as any });
  }

  async getInterviewsByUser(userId: string): Promise<IInterview[]> {
    return interviewRepository.findByUser(userId);
  }

  async getUpcomingInterviews(userId: string): Promise<IInterview[]> {
    return interviewRepository.getUpcomingInterviews(userId);
  }

  async updateInterview(userId: string, interviewId: string, data: Partial<IInterview>): Promise<IInterview> {
    const interview = await interviewRepository.findById(interviewId);
    
    if (!interview) {
      throw ApiError.notFound("Interview not found");
    }

    if (interview.user.toString() !== userId) {
      throw ApiError.forbidden("Not authorized to update this interview");
    }

    const updated = await interviewRepository.updateById(interviewId, data);
    return updated!;
  }

  async deleteInterview(userId: string, interviewId: string): Promise<void> {
    const interview = await interviewRepository.findById(interviewId);
    
    if (!interview) {
      throw ApiError.notFound("Interview not found");
    }

    if (interview.user.toString() !== userId) {
      throw ApiError.forbidden("Not authorized to delete this interview");
    }

    await interviewRepository.deleteById(interviewId);
  }
}

export const interviewService = new InterviewService();
