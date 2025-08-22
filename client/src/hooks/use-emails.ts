import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { Email, UpdateEmailPriority, BulkUpdateEmails } from "@shared/schema";

export function useEmails() {
  return useQuery<Email[]>({
    queryKey: ["/api/emails"],
  });
}

export function useEmailById(id: string) {
  return useQuery<Email>({
    queryKey: ["/api/emails", id],
    enabled: !!id,
  });
}

export function useUpdateEmailPriority() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: UpdateEmailPriority) => {
      const response = await apiRequest("PATCH", `/api/emails/${data.id}/priority`, {
        priority: data.priority,
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/emails"] });
    },
  });
}

export function useBulkUpdateEmails() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: BulkUpdateEmails) => {
      const response = await apiRequest("PATCH", "/api/emails/bulk", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/emails"] });
    },
  });
}

export function useSearchEmails(query: string) {
  return useQuery<Email[]>({
    queryKey: ["/api/emails/search", query],
    enabled: query.length > 0,
  });
}

export function useFilterEmailsByPriority(priority: string) {
  return useQuery<Email[]>({
    queryKey: ["/api/emails/filter/priority", priority],
    enabled: priority !== "all",
  });
}
