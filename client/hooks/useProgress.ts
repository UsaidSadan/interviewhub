import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { progressService } from "@/services/progress.service";
import { QUERY_KEYS } from "@/lib/constants";
import { toast } from "sonner";

export function useBookmarks() {
  return useQuery({
    queryKey: ["bookmarks"],
    queryFn: () => progressService.getBookmarks(),
  });
}

export function useToggleSolve() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ questionId, solved }: { questionId: string; solved: boolean }) =>
      progressService.toggleSolve(questionId, solved),
    onSuccess: () => {
      // Invalidate relevant queries
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.DASHBOARD });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.QUESTIONS });
      toast.success("Progress updated");
    },
  });
}

export function useToggleBookmark() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ questionId, bookmarked }: { questionId: string; bookmarked: boolean }) =>
      progressService.toggleBookmark(questionId, bookmarked),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bookmarks"] });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.QUESTIONS });
      toast.success("Bookmarks updated");
    },
  });
}
