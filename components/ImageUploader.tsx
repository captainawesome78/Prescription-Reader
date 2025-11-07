
import React, { useRef } from 'react';

interface ImageUploaderProps {
  onImageChange: (file: File) => void;
  imageUrl: string | null;
  onReset: () => void;
}

const UploadIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
    </svg>
);

const XCircleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);


export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageChange, imageUrl, onReset }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      onImageChange(event.target.files[0]);
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (event.dataTransfer.files && event.dataTransfer.files[0]) {
      onImageChange(event.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    event.stopPropagation();
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  if (imageUrl) {
    return (
      <div className="relative w-full aspect-video rounded-lg overflow-hidden border-2 border-dashed border-slate-300 dark:border-slate-600 flex justify-center items-center">
        <img src={imageUrl} alt="Prescription preview" className="object-contain max-h-full max-w-full" />
        <button
          onClick={onReset}
          className="absolute top-2 right-2 p-1.5 bg-white/70 dark:bg-slate-800/70 text-slate-700 dark:text-slate-200 rounded-full hover:bg-white dark:hover:bg-slate-700 transition-colors"
          aria-label="Remove image"
        >
          <XCircleIcon />
        </button>
      </div>
    );
  }

  return (
    <div className="w-full">
      <label
        htmlFor="file-upload"
        className="relative block w-full p-8 text-center border-2 border-dashed rounded-lg border-slate-300 dark:border-slate-600 hover:border-blue-500 dark:hover:border-blue-500 cursor-pointer transition-colors"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onClick={(e) => {
            // prevent opening file dialog twice
            if ((e.target as HTMLElement).tagName.toLowerCase() !== 'input') {
                e.preventDefault();
                triggerFileSelect();
            }
        }}
      >
        <div className="flex flex-col items-center justify-center space-y-2">
            <UploadIcon />
            <p className="font-semibold text-slate-700 dark:text-slate-300">
                <span className="text-blue-600 dark:text-blue-400">Click to upload</span> or drag and drop
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">PNG, JPG, or WEBP</p>
        </div>
        <input
            id="file-upload"
            name="file-upload"
            type="file"
            className="sr-only"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/png, image/jpeg, image/webp"
        />
      </label>
    </div>
  );
};
