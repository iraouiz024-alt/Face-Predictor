import React, { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { UploadCloud, FileImage, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

interface UploadZoneProps {
  onUpload: (file: File) => void;
  isPending: boolean;
}

export function UploadZone({ onUpload, isPending }: UploadZoneProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0 && !isPending) {
        onUpload(acceptedFiles[0]);
      }
    },
    [onUpload, isPending]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/jpeg": [".jpeg", ".jpg"],
      "image/png": [".png"],
      "image/webp": [".webp"],
    },
    maxFiles: 1,
    disabled: isPending,
  });

  return (
    <div
      {...getRootProps()}
      className={cn(
        "relative flex flex-col items-center justify-center w-full min-h-[300px] p-8 overflow-hidden transition-all duration-300 ease-out border-2 border-dashed rounded-2xl cursor-pointer group",
        isDragActive
          ? "border-primary bg-primary/5"
          : "border-border hover:border-primary/50 hover:bg-muted/50",
        isPending && "pointer-events-none opacity-80 border-primary/20 bg-muted/20"
      )}
    >
      <input {...getInputProps()} />

      <AnimatePresence mode="wait">
        {isPending ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex flex-col items-center text-center space-y-6"
          >
            <div className="relative">
              <div className="absolute inset-0 blur-xl bg-primary/20 rounded-full animate-pulse" />
              <div className="relative flex items-center justify-center w-20 h-20 bg-background border border-border shadow-sm rounded-full">
                <Loader2 className="w-8 h-8 text-primary animate-spin" />
              </div>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-medium text-foreground tracking-tight">Analyzing Facial Features</h3>
              <p className="text-sm text-muted-foreground max-w-xs">
                Running multi-layer CNN prediction models to determine age, gender, and ethnicity...
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="idle"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex flex-col items-center text-center space-y-6"
          >
            <div className="flex items-center justify-center w-20 h-20 bg-primary/5 text-primary rounded-full transition-transform group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground duration-500 ease-out">
              {isDragActive ? (
                <FileImage className="w-8 h-8" />
              ) : (
                <UploadCloud className="w-8 h-8" />
              )}
            </div>
            
            <div className="space-y-2">
              <h3 className="text-xl font-medium tracking-tight text-foreground">
                {isDragActive ? "Drop image here" : "Upload a photo"}
              </h3>
              <p className="text-sm text-muted-foreground max-w-sm">
                Drag and drop a clear portrait photo, or click to browse files.
                Supports JPG, PNG and WebP.
              </p>
            </div>
            
            <div className="px-6 py-2.5 text-sm font-medium transition-colors border border-border rounded-full bg-background shadow-sm group-hover:shadow group-hover:border-primary/30">
              Select Image
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Decorative dashed border animation when loading */}
      {isPending && (
        <svg className="absolute inset-0 w-full h-full pointer-events-none rounded-2xl" style={{ strokeDasharray: '10, 10' }}>
           <rect width="100%" height="100%" fill="none" rx="16" stroke="currentColor" strokeWidth="2" className="text-primary/30 animate-dash-pulse" />
        </svg>
      )}
    </div>
  );
}
