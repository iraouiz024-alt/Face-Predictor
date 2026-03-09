import React, { useState } from "react";
import { UploadZone } from "@/components/UploadZone";
import { PredictionResultCard } from "@/components/PredictionResultCard";
import { HistoryCard } from "@/components/HistoryCard";
import { useCreatePrediction, usePredictions } from "@/hooks/use-predictions";
import type { Prediction } from "@shared/schema";
import { motion } from "framer-motion";
import { Skeleton } from "@/components/ui/skeleton";
import { Layers } from "lucide-react";

export default function Home() {
  const [activePrediction, setActivePrediction] = useState<Prediction | null>(null);
  const createPrediction = useCreatePrediction();
  const { data: history, isLoading: isHistoryLoading } = usePredictions();

  const handleUpload = async (file: File) => {
    try {
      const result = await createPrediction.mutateAsync(file);
      setActivePrediction(result);
      
      // Smooth scroll to result if needed
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      // Error is handled by a toast in the hook
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl">
        <div className="container max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
              <Layers className="w-4 h-4" />
            </div>
            <span className="font-semibold tracking-tight text-lg">Aura</span>
          </div>
          <nav className="hidden md:flex text-sm font-medium text-muted-foreground">
            Demographic Prediction Engine
          </nav>
        </div>
      </header>

      <main className="container max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-20 space-y-24">
        
        {/* Hero Section */}
        <section className="space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <motion.h1 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-semibold tracking-tight text-foreground"
            >
              Analyze Faces with Precision
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg text-muted-foreground"
            >
              Upload a portrait photo to predict age, gender, and ethnicity using our advanced multi-layer CNN architecture.
            </motion.p>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="max-w-3xl mx-auto"
          >
            <UploadZone 
              onUpload={handleUpload} 
              isPending={createPrediction.isPending} 
            />
          </motion.div>

          {/* Active Result */}
          {activePrediction && (
            <div className="pt-8">
              <PredictionResultCard prediction={activePrediction} isLatest />
            </div>
          )}
        </section>

        {/* History Section */}
        <section className="space-y-8">
          <div className="flex items-center justify-between border-b border-border pb-4">
            <h3 className="text-2xl font-medium tracking-tight">Recent Analysis</h3>
            <span className="text-sm font-mono text-muted-foreground">
              {history?.length || 0} RECORDS
            </span>
          </div>

          {isHistoryLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="space-y-3">
                  <Skeleton className="w-full aspect-[4/3] rounded-xl" />
                  <Skeleton className="h-4 w-2/3" />
                  <div className="flex gap-2">
                    <Skeleton className="h-6 w-12 rounded-md" />
                    <Skeleton className="h-6 w-16 rounded-md" />
                  </div>
                </div>
              ))}
            </div>
          ) : history && history.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {history
                // Sort by descending ID/CreatedAt roughly so newest is first
                .sort((a, b) => b.id - a.id)
                .map((prediction) => (
                <HistoryCard key={prediction.id} prediction={prediction} />
              ))}
            </div>
          ) : (
            <div className="py-20 flex flex-col items-center justify-center text-center space-y-3 border border-dashed border-border rounded-2xl bg-muted/20">
              <Layers className="w-10 h-10 text-muted-foreground/50" />
              <p className="text-muted-foreground font-medium">No history yet</p>
              <p className="text-sm text-muted-foreground/70 max-w-sm">
                Upload your first image above to see the demographic prediction results appear here.
              </p>
            </div>
          )}
        </section>

      </main>
      
      <footer className="py-8 border-t border-border mt-12">
        <div className="container max-w-6xl mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>Powered by UTKFace Dataset & CNN Models.</p>
        </div>
      </footer>
    </div>
  );
}
