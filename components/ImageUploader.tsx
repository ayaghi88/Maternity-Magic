import React, { useRef } from 'react';
import { Upload, Image as ImageIcon } from 'lucide-react';

interface ImageUploaderProps {
  onImageSelected: (base64: string) => void;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelected }) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      onImageSelected(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div 
      className="w-full max-w-2xl mx-auto border-2 border-dashed border-rose-200 bg-white/50 rounded-3xl p-12 text-center cursor-pointer hover:border-rose-400 hover:bg-rose-50 transition-all duration-300 group"
      onClick={() => inputRef.current?.click()}
    >
      <input 
        type="file" 
        ref={inputRef} 
        className="hidden" 
        accept="image/*" 
        onChange={handleFileChange}
      />
      <div className="flex flex-col items-center gap-4">
        <div className="w-20 h-20 bg-rose-100 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
          <Upload className="w-8 h-8 text-rose-500" />
        </div>
        <h3 className="font-serif text-2xl text-stone-800">Upload your photo</h3>
        <p className="text-stone-500 max-w-sm">
          Select a clear photo to transform into a beautiful maternity keepsake.
        </p>
        <span className="text-xs text-stone-400 uppercase tracking-wider font-bold mt-2">
          Supports JPG, PNG, WebP
        </span>
      </div>
    </div>
  );
};