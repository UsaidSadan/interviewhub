import { User } from "../models/user.model";
import { Company } from "../models/company.model";
import { Question } from "../models/question.model";
import { Interview } from "../models/interview.model";

export class AdminRepository {
  /**
   * Get system-wide statistics for the admin dashboard.
   */
  async getSystemStats(): Promise<{
    totalUsers: number;
    totalCompanies: number;
    totalQuestions: number;
    totalInterviews: number;
  }> {
    const [totalUsers, totalCompanies, totalQuestions, totalInterviews] =
      await Promise.all([
        User.countDocuments().exec(),
        Company.countDocuments().exec(),
        Question.countDocuments().exec(),
        Interview.countDocuments().exec(),
      ]);

    return {
      totalUsers,
      totalCompanies,
      totalQuestions,
      totalInterviews,
    };
  }
}

export const adminRepository = new AdminRepository();
