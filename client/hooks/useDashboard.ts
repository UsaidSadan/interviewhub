import { useQuery } from "@tanstack/react-query";
import { dashboardService } from "@/services/dashboard.service";
import { QUERY_KEYS } from "@/lib/constants";

export function useDashboardStats() {
  return useQuery({
    queryKey: QUERY_KEYS.DASHBOARD,
    queryFn: () => dashboardService.getDashboard(),
  });
}
