import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { interviewService } from "@/services/interview.service";
import { QUERY_KEYS } from "@/lib/constants";
import { toast } from "sonner";
import type { Interview } from "@/types";

export function useMyInterviews() {
  return useQuery({
    queryKey: QUERY_KEYS.INTERVIEWS,
    queryFn: () => interviewService.getMyInterviews(),
  });
}

export function useUpcomingInterviews() {
  return useQuery({
    queryKey: [...QUERY_KEYS.INTERVIEWS, "upcoming"],
    queryFn: () => interviewService.getUpcomingInterviews(),
  });
}

export function useCreateInterview() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<Interview>) => interviewService.createInterview(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.INTERVIEWS });
      toast.success("Interview scheduled successfully");
    },
  });
}

export function useUpdateInterview() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Interview> }) => interviewService.updateInterview(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.INTERVIEWS });
      toast.success("Interview updated successfully");
    },
  });
}

export function useDeleteInterview() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => interviewService.deleteInterview(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.INTERVIEWS });
      toast.success("Interview deleted successfully");
    },
  });
}
