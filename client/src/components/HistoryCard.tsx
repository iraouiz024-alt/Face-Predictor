import React from "react";
import type { Prediction } from "@shared/schema";
import { format } from "date-fns";
import { motion } from "framer-motion";

interface HistoryCardProps {
  prediction: Prediction;
}

export function HistoryCard({ prediction }: HistoryCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="group flex flex-col overflow-hidden bg-card border border-border/60 hover:border-border rounded-xl shadow-sm hover:shadow-md transition-all duration-300"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={prediction.imageUrl}
          alt="History item"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      
      <div className="p-4 flex flex-col space-y-3">
        <div className="flex justify-between items-center text-xs text-muted-foreground">
          <span className="font-mono">{prediction.id.toString().padStart(4, '0')}</span>
          <span>{prediction.createdAt ? format(new Date(prediction.createdAt), "MMM d, yyyy") : ''}</span>
        </div>
        
        <div className="flex flex-wrap gap-2">
          <span className="inline-flex items-center px-2 py-0.5 text-xs font-mono font-medium rounded-md bg-secondary text-secondary-foreground border border-border/50">
            {prediction.age}y
          </span>
          <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium rounded-md bg-secondary text-secondary-foreground border border-border/50">
            {prediction.gender}
          </span>
          <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium rounded-md bg-secondary text-secondary-foreground border border-border/50 truncate max-w-full">
            {prediction.ethnicity}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
