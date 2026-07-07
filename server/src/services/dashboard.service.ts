import mongoose from "mongoose";
import { Progress } from "../models/progress.model";
import { Question } from "../models/question.model";

export class DashboardService {
  async getDashboardData(userId: string) {
    const userObjectId = new mongoose.Types.ObjectId(userId);

    // Run aggregations in parallel
    const [
      totalQuestions,
      solvedQuestions,
      difficultyStats,
      topicStats,
      heatmapData,
    ] = await Promise.all([
      // Total available questions
      Question.countDocuments(),
      
      // Total solved by this user
      Progress.countDocuments({ user: userObjectId, solved: true }),

      // Difficulty distribution (Easy/Medium/Hard)
      Progress.aggregate([
        { $match: { user: userObjectId, solved: true } },
        {
          $lookup: {
            from: "questions",
            localField: "question",
            foreignField: "_id",
            as: "qDetails",
          },
        },
        { $unwind: "$qDetails" },
        {
          $group: {
            _id: "$qDetails.difficulty",
            count: { $sum: 1 },
          },
        },
      ]),

      // Topic distribution
      Progress.aggregate([
        { $match: { user: userObjectId, solved: true } },
        {
          $lookup: {
            from: "questions",
            localField: "question",
            foreignField: "_id",
            as: "qDetails",
          },
        },
        { $unwind: "$qDetails" },
        {
          $group: {
            _id: "$qDetails.topic",
            count: { $sum: 1 },
          },
        },
      ]),

      // Heatmap data: count solved per day
      Progress.aggregate([
        { $match: { user: userObjectId, solved: true, solvedAt: { $exists: true } } },
        {
          $group: {
            _id: {
              $dateToString: { format: "%Y-%m-%d", date: "$solvedAt" },
            },
            count: { $sum: 1 },
          },
        },
        { $sort: { _id: 1 } },
      ]),
    ]);

    // Format distributions
    const difficultyDistribution = {
      Easy: 0,
      Medium: 0,
      Hard: 0,
    };
    difficultyStats.forEach((stat) => {
      if (stat._id) {
        difficultyDistribution[stat._id as keyof typeof difficultyDistribution] = stat.count;
      }
    });

    const topicDistribution = topicStats.map((stat) => ({
      topic: stat._id,
      count: stat.count,
    }));

    return {
      totalQuestions,
      solvedQuestions,
      remainingQuestions: totalQuestions - solvedQuestions,
      completionPercentage: totalQuestions === 0 ? 0 : Math.round((solvedQuestions / totalQuestions) * 100),
      difficultyDistribution,
      topicDistribution,
      heatmapData: heatmapData.map((d) => ({ date: d._id, count: d.count })),
    };
  }
}

export const dashboardService = new DashboardService();
