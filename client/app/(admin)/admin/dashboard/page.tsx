"use client";

import { useAdminStats } from "@/hooks/useAdmin";
import { Loader2, Users, Building2, FileCode2, Video } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function AdminDashboardPage() {
  const { data: stats, isLoading } = useAdminStats();

  if (isLoading) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  const statCards = [
    { title: "Total Users", value: stats?.totalUsers || 0, icon: Users, color: "text-blue-500", bg: "bg-blue-500/10" },
    { title: "Companies", value: stats?.totalCompanies || 0, icon: Building2, color: "text-purple-500", bg: "bg-purple-500/10" },
    { title: "Questions", value: stats?.totalQuestions || 0, icon: FileCode2, color: "text-green-500", bg: "bg-green-500/10" },
    { title: "Mock Interviews", value: stats?.totalInterviews || 0, icon: Video, color: "text-orange-500", bg: "bg-orange-500/10" },
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">System Overview</h1>
        <p className="text-muted-foreground mt-2">Platform analytics and statistics at a glance.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-card/50 backdrop-blur-sm p-6 rounded-2xl border border-border/40 shadow-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center", card.bg)}>
                <card.icon className={cn("w-5 h-5", card.color)} />
              </div>
            </div>
            <h3 className="text-3xl font-bold mb-1">{card.value.toLocaleString()}</h3>
            <p className="text-[13px] text-muted-foreground font-medium">{card.title}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
