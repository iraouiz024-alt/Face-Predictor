import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";
import type { Prediction } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

// Fetch history of predictions
export function usePredictions() {
  return useQuery({
    queryKey: [api.predictions.list.path],
    queryFn: async () => {
      const res = await fetch(api.predictions.list.path);
      if (!res.ok) {
        throw new Error("Failed to fetch predictions history");
      }
      // Parse with fallback for date coercion if needed by custom schema validation
      const data = await res.json();
      return data as Prediction[];
    },
  });
}

// Create a new prediction (upload image)
export function useCreatePrediction() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append("image", file);

      // We do NOT set Content-Type header here. 
      // The browser automatically sets it to multipart/form-data with the correct boundary.
      const res = await fetch(api.predictions.create.path, {
        method: api.predictions.create.method,
        body: formData,
      });

      if (!res.ok) {
        let errorMessage = "Failed to analyze image";
        try {
          const errData = await res.json();
          errorMessage = errData.message || errorMessage;
        } catch {
          // ignore parsing error
        }
        throw new Error(errorMessage);
      }

      const data = await res.json();
      return data as Prediction;
    },
    onSuccess: () => {
      // Invalidate the history list to show the new item
      queryClient.invalidateQueries({ queryKey: [api.predictions.list.path] });
    },
    onError: (error) => {
      toast({
        title: "Prediction Failed",
        description: error.message,
        variant: "destructive",
      });
    }
  });
}
