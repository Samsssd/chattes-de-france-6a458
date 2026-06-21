"use client";

import { useState, useRef, ChangeEvent } from "react";
import { Upload, X, ImageIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { uploadCatImage } from "@/app/actions/uploadCatImage";

interface ImageUploadProps {
  onUpload: (url: string) => void;
  value?: string;
}

export function ImageUpload({ onUpload, value }: ImageUploadProps) {
  const [preview, setPreview] = useState<string | null>(value ?? null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);
    setIsUploading(true);

    try {
      const localPreview = URL.createObjectURL(file);
      setPreview(localPreview);

      const formData = new FormData();
      formData.set("file", file);

      const url = await uploadCatImage(formData);
      onUpload(url);
    } catch (err) {
      setPreview(null);
      setError(err instanceof Error ? err.message : "Échec de l'envoi de l'image");
      if (inputRef.current) inputRef.current.value = "";
    } finally {
      setIsUploading(false);
    }
  }

  function clearImage() {
    setPreview(null);
    onUpload("");
    if (inputRef.current) inputRef.current.value = "";
  }

  return (
    <div className="space-y-3">
      <input
        ref={inputRef}
        type="file"
        name="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleFileChange}
        className="hidden"
      />

      <AnimatePresence mode="wait">
        {!preview ? (
          <motion.button
            key="upload"
            type="button"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            disabled={isUploading}
            onClick={() => inputRef.current?.click()}
            className="group relative flex w-full flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed border-rose/40 bg-blush/30 p-10 text-center transition-colors hover:border-coral hover:bg-blush/50 disabled:opacity-60"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-sm transition-transform group-hover:scale-110">
              {isUploading ? (
                <span className="h-7 w-7 animate-spin rounded-full border-2 border-rose border-t-coral" />
              ) : (
                <Upload className="h-7 w-7 text-coral" />
              )}
            </span>
            <span className="space-y-1">
              <span className="block text-sm font-semibold text-wine">
                {isUploading ? "Envoi en cours..." : "Cliquez pour ajouter une photo"}
              </span>
              <span className="block text-xs text-ink/60">
                JPG, PNG ou WebP — max. 5 Mo
              </span>
            </span>
          </motion.button>
        ) : (
          <motion.div
            key="preview"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            className="relative aspect-video w-full overflow-hidden rounded-2xl border border-rose/20 bg-blush/20 shadow-sm"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={preview}
              alt="Aperçu de la photo"
              className="h-full w-full object-cover"
            />
            <button
              type="button"
              onClick={clearImage}
              className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-wine shadow-sm backdrop-blur-sm transition-transform hover:scale-110"
              aria-label="Retirer l'image"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {error && (
        <p className="flex items-center gap-2 text-sm text-red-600">
          <ImageIcon className="h-4 w-4" />
          {error}
        </p>
      )}
    </div>
  );
}
