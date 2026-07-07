import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { noteService, NoteFilters } from "@/services/note.service";
import { QUERY_KEYS } from "@/lib/constants";
import { toast } from "sonner";
import type { Note } from "@/types";

export function useNotes(params?: NoteFilters) {
  return useQuery({
    queryKey: [...QUERY_KEYS.NOTES, params],
    queryFn: () => noteService.listNotes(params),
  });
}

export function useNote(id: string) {
  return useQuery({
    queryKey: [...QUERY_KEYS.NOTES, id],
    queryFn: () => noteService.getNote(id),
    enabled: !!id && id !== "new",
  });
}

export function useCreateNote() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<Note>) => noteService.createNote(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.NOTES });
      toast.success("Note created");
    },
  });
}

export function useUpdateNote() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Note> }) => noteService.updateNote(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.NOTES });
      queryClient.invalidateQueries({ queryKey: [...QUERY_KEYS.NOTES, variables.id] });
    },
    // We don't toast on every update to avoid spam during autosave
  });
}

export function useDeleteNote() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => noteService.deleteNote(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.NOTES });
      toast.success("Note deleted");
    },
  });
}
