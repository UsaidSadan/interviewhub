import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { adminService } from "@/services/admin.service";
import { toast } from "sonner";
import { User, Company, Question } from "@/types";

export const ADMIN_QUERY_KEYS = {
  STATS: ["admin-stats"],
  USERS: (params: any) => ["admin-users", params],
  COMPANIES: (params: any) => ["admin-companies", params],
  QUESTIONS: (params: any) => ["admin-questions", params],
};

export function useAdminStats() {
  return useQuery({
    queryKey: ADMIN_QUERY_KEYS.STATS,
    queryFn: () => adminService.getDashboardStats(),
  });
}

export function useAdminUsers(params: any) {
  return useQuery({
    queryKey: ADMIN_QUERY_KEYS.USERS(params),
    queryFn: () => adminService.listUsers(params),
  });
}

export function useUpdateUserRole() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ userId, role }: { userId: string; role: "user" | "admin" }) =>
      adminService.updateUserRole(userId, role),
    onSuccess: () => {
      toast.success("User role updated successfully");
      queryClient.invalidateQueries({ queryKey: ["admin-users"] });
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Failed to update user role");
    },
  });
}

export function useAdminCompanies(params: any) {
  return useQuery({
    queryKey: ADMIN_QUERY_KEYS.COMPANIES(params),
    queryFn: () => adminService.listCompanies(params),
  });
}

export function useCreateCompany() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<Company>) => adminService.createCompany(data),
    onSuccess: () => {
      toast.success("Company created");
      queryClient.invalidateQueries({ queryKey: ["admin-companies"] });
    },
  });
}

export function useUpdateCompany() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Company> }) => adminService.updateCompany(id, data),
    onSuccess: () => {
      toast.success("Company updated");
      queryClient.invalidateQueries({ queryKey: ["admin-companies"] });
    },
  });
}

export function useDeleteCompany() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => adminService.deleteCompany(id),
    onSuccess: () => {
      toast.success("Company deleted");
      queryClient.invalidateQueries({ queryKey: ["admin-companies"] });
    },
  });
}

export function useAdminQuestions(params: any) {
  return useQuery({
    queryKey: ADMIN_QUERY_KEYS.QUESTIONS(params),
    queryFn: () => adminService.listQuestions(params),
  });
}

export function useDeleteQuestion() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => adminService.deleteQuestion(id),
    onSuccess: () => {
      toast.success("Question deleted");
      queryClient.invalidateQueries({ queryKey: ["admin-questions"] });
    },
  });
}
