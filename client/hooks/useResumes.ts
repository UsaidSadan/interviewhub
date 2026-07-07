import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { resumeService } from "@/services/resume.service";
import { QUERY_KEYS } from "@/lib/constants";
import { toast } from "sonner";

export function useResumes() {
  return useQuery({
    queryKey: QUERY_KEYS.RESUMES,
    queryFn: () => resumeService.listResumes(),
  });
}

export function useUploadResume() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (file: File) => resumeService.uploadResume(file),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.RESUMES });
      toast.success("Resume uploaded successfully");
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Failed to upload resume");
    },
  });
}

export function useDeleteResume() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => resumeService.deleteResume(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.RESUMES });
      toast.success("Resume deleted");
    },
  });
}
