
import React, { useRef } from 'react';

interface ImageUploadProps {
  onImageSelect: (base64: string) => void;
}

const ImageUpload: React.FC<ImageUploadProps> = ({ onImageSelect }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageSelect(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <div 
      onClick={triggerUpload}
      className="group relative cursor-pointer border-2 border-dashed border-gray-300 hover:border-blue-500 rounded-2xl p-12 transition-all duration-200 bg-white shadow-sm flex flex-col items-center justify-center space-y-4"
    >
      <input 
        type="file" 
        className="hidden" 
        accept="image/*" 
        onChange={handleFileChange}
        ref={fileInputRef}
      />
      <div className="bg-blue-50 p-4 rounded-full group-hover:scale-110 transition-transform">
        <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      </div>
      <div className="text-center">
        <p className="text-lg font-semibold text-gray-900">Upload Room Photo</p>
        <p className="text-sm text-gray-500">Click or drag and drop. Supports JPG, PNG.</p>
      </div>
      <div className="text-xs text-gray-400 mt-4">
        Tip: Higher resolution photos of empty rooms work best.
      </div>
    </div>
  );
};

export default ImageUpload;
