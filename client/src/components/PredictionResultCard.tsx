import React from "react";
import { motion } from "framer-motion";
import type { Prediction } from "@shared/schema";
import { format } from "date-fns";

interface PredictionResultCardProps {
  prediction: Prediction;
  isLatest?: boolean;
}

function StatItem({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="flex flex-col p-4 space-y-1 bg-muted/40 rounded-xl border border-border/50">
      <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
        {label}
      </span>
      <span className="font-mono text-xl md:text-2xl font-semibold tracking-tight text-foreground">
        {value}
      </span>
    </div>
  );
}

export function PredictionResultCard({ prediction, isLatest = false }: PredictionResultCardProps) {
  return (
    <motion.div
      initial={isLatest ? { opacity: 0, y: 20, scale: 0.95 } : { opacity: 0 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="overflow-hidden bg-card border border-border shadow-md rounded-2xl"
    >
      <div className="grid md:grid-cols-[1fr_1.5fr] gap-0">
        
        {/* Image Section */}
        <div className="relative aspect-square md:aspect-auto md:h-full bg-muted overflow-hidden">
          <img
            src={prediction.imageUrl}
            alt="Uploaded face"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
          />
          {isLatest && (
            <div className="absolute top-4 left-4">
              <span className="inline-flex items-center px-2.5 py-1 text-xs font-medium rounded-full bg-primary text-primary-foreground backdrop-blur-md shadow-sm">
                Latest Result
              </span>
            </div>
          )}
        </div>

        {/* Details Section */}
        <div className="flex flex-col justify-between p-6 md:p-8 space-y-8">
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Analysis Complete</h2>
              {prediction.createdAt && (
                <span className="text-sm text-muted-foreground">
                  {format(new Date(prediction.createdAt), "MMM d, h:mm a")}
                </span>
              )}
            </div>
            
            <p className="text-muted-foreground mb-8">
              Based on our multi-layer CNN analysis, here are the estimated demographics for the provided image.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
              <StatItem label="Estimated Age" value={prediction.age} />
              <StatItem label="Gender" value={prediction.gender} />
              <StatItem label="Ethnicity" value={prediction.ethnicity} />
            </div>
          </div>
        </div>

      </div>
    </motion.div>
  );
}
