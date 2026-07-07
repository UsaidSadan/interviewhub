import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { userService } from "@/services/user.service";
import { QUERY_KEYS } from "@/lib/constants";
import { toast } from "sonner";
import type { User } from "@/types";

export function useProfile(idOrUsername: string) {
  return useQuery({
    queryKey: [...QUERY_KEYS.USER, "profile", idOrUsername],
    queryFn: () => userService.getProfile(idOrUsername),
    enabled: !!idOrUsername,
  });
}

export function useUpdateProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<User>) => userService.updateProfile(data),
    onSuccess: (data) => {
      queryClient.setQueryData(QUERY_KEYS.USER, data); // update auth context
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.USER });
      toast.success("Profile updated successfully");
    },
  });
}

export function useUploadAvatar() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (file: File) => userService.uploadAvatar(file),
    onSuccess: (data) => {
      queryClient.setQueryData(QUERY_KEYS.USER, data);
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.USER });
      toast.success("Avatar updated successfully");
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Failed to upload avatar");
    },
  });
}
