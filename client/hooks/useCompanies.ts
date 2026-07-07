import { useQuery } from "@tanstack/react-query";
import { companyService } from "@/services/company.service";
import { QUERY_KEYS } from "@/lib/constants";

export function useCompanies(params?: { page?: number; limit?: number; search?: string }) {
  return useQuery({
    queryKey: [...QUERY_KEYS.COMPANIES, params],
    queryFn: () => companyService.listCompanies(params),
  });
}

export function useCompany(slug: string) {
  return useQuery({
    queryKey: [...QUERY_KEYS.COMPANIES, slug],
    queryFn: () => companyService.getCompanyBySlug(slug),
    enabled: !!slug,
  });
}
