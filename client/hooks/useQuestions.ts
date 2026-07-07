import { useQuery } from "@tanstack/react-query";
import { questionService, QuestionFilters } from "@/services/question.service";
import { QUERY_KEYS } from "@/lib/constants";

export function useQuestions(params?: QuestionFilters) {
  return useQuery({
    queryKey: [...QUERY_KEYS.QUESTIONS, params],
    queryFn: () => questionService.listQuestions(params),
  });
}

export function useQuestion(slug: string) {
  return useQuery({
    queryKey: [...QUERY_KEYS.QUESTIONS, slug],
    queryFn: () => questionService.getQuestionBySlug(slug),
    enabled: !!slug,
  });
}
