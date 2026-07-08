import { adminRepository } from "../repositories/admin.repository";

export class AdminAnalyticsService {
  async getDashboardStats() {
    return adminRepository.getSystemStats();
  }
}

export const adminAnalyticsService = new AdminAnalyticsService();
