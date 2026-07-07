"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { authService } from "@/services/auth.service";
import { QUERY_KEYS, ROUTES } from "@/lib/constants";
import type { LoginPayload, SignupPayload } from "@/types";
import { toast } from "sonner";

/**
 * Query hook — fetch the current authenticated user.
 * Runs on mount; drives the auth state for the entire app.
 */
export function useCurrentUser() {
  return useQuery({
    queryKey: QUERY_KEYS.USER,
    queryFn: async () => {
      const res = await authService.getCurrentUser();
      return res.data.user;
    },
    retry: false,
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
}

/**
 * Mutation hook — signup.
 */
export function useSignup() {
  const router = useRouter();

  return useMutation({
    mutationFn: (data: SignupPayload) => authService.signup(data),
    onSuccess: (res) => {
      toast.success(res.message);
      router.push(ROUTES.LOGIN);
    },
    onError: (error: any) => {
      const message =
        error?.response?.data?.message || "Signup failed. Please try again.";
      toast.error(message);
    },
  });
}

/**
 * Mutation hook — login.
 */
export function useLogin() {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: LoginPayload) => authService.login(data),
    onSuccess: (res) => {
      // Update cached user data immediately
      queryClient.setQueryData(QUERY_KEYS.USER, res.data.user);
      toast.success(res.message);
      router.push(ROUTES.DASHBOARD);
    },
    onError: (error: any) => {
      const message =
        error?.response?.data?.message || "Login failed. Please try again.";
      toast.error(message);
    },
  });
}

/**
 * Mutation hook — logout.
 */
export function useLogout() {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => authService.logout(),
    onSuccess: () => {
      queryClient.setQueryData(QUERY_KEYS.USER, null);
      queryClient.clear();
      toast.success("Logged out successfully");
      router.push(ROUTES.LOGIN);
    },
    onError: () => {
      // Even if the API call fails, clear local state
      queryClient.setQueryData(QUERY_KEYS.USER, null);
      queryClient.clear();
      router.push(ROUTES.LOGIN);
    },
  });
}

/**
 * Mutation hook — forgot password.
 */
export function useForgotPassword() {
  return useMutation({
    mutationFn: (email: string) => authService.forgotPassword(email),
    onSuccess: (res) => {
      toast.success(res.message);
    },
    onError: (error: any) => {
      const message =
        error?.response?.data?.message ||
        "Failed to send reset email. Please try again.";
      toast.error(message);
    },
  });
}

/**
 * Mutation hook — reset password.
 */
export function useResetPassword() {
  const router = useRouter();

  return useMutation({
    mutationFn: (data: {
      token: string;
      password: string;
      confirmPassword: string;
    }) => authService.resetPassword(data),
    onSuccess: (res) => {
      toast.success(res.message);
      router.push(ROUTES.LOGIN);
    },
    onError: (error: any) => {
      const message =
        error?.response?.data?.message ||
        "Failed to reset password. Please try again.";
      toast.error(message);
    },
  });
}

/**
 * Mutation hook — verify email.
 */
export function useVerifyEmail() {
  return useMutation({
    mutationFn: (token: string) => authService.verifyEmail(token),
    onSuccess: (res) => {
      toast.success(res.message);
    },
    onError: (error: any) => {
      const message =
        error?.response?.data?.message ||
        "Email verification failed. The link may have expired.";
      toast.error(message);
    },
  });
}
