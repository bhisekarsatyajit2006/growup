import React, { useRef, useState } from 'react';
import { Upload, X, Sparkles, Image as ImageIcon } from 'lucide-react';

export const MAX_UPLOAD_IMAGE_BYTES = 10 * 1024; // Strictly < 10 KB

const ALLOWED_IMAGE_TYPES = new Set([
  'image/png',
  'image/jpeg',
  'image/jpg',
  'image/webp',
  'image/gif',
]);

interface SmallImageUploaderProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  compact?: boolean;
}

function getDataUriBytes(dataUri: string): number | null {
  const match = dataUri.match(/^data:image\/[a-zA-Z0-9.+-]+;base64,([A-Za-z0-9+/=]+)$/);
  if (!match) return null;
  const b64 = match[1];
  const padding = b64.endsWith('==') ? 2 : b64.endsWith('=') ? 1 : 0;
  return Math.floor((b64.length * 3) / 4) - padding;
}

async function compressImageUnder10Kb(file: File): Promise<string> {
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Could not decode image'));
      el.src = objectUrl;
    });

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas not supported');

    const maxWidths = [640, 480, 360, 260, 180];
    const qualities = [0.72, 0.56, 0.42, 0.28];

    for (const targetW of maxWidths) {
      const scale = Math.min(1, targetW / Math.max(1, img.width));
      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      for (const quality of qualities) {
        const webp = canvas.toDataURL('image/webp', quality);
        const bytes = getDataUriBytes(webp);
        if (bytes !== null && bytes < MAX_UPLOAD_IMAGE_BYTES) {
          return webp;
        }
      }
    }

    throw new Error('Image is too detailed to compress below 10 KB');
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export const SmallImageUploader: React.FC<SmallImageUploaderProps> = ({
  label,
  value,
  onChange,
  placeholder = 'Upload < 10 KB image or paste image URL',
  compact = false,
}) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [error, setError] = useState('');
  const [oversizedFile, setOversizedFile] = useState<File | null>(null);
  const [compressing, setCompressing] = useState(false);

  const uploadedBytes = value.startsWith('data:') ? getDataUriBytes(value) : null;

  const handleFilePick = (file: File | undefined) => {
    setError('');
    setOversizedFile(null);
    if (!file) return;

    if (!ALLOWED_IMAGE_TYPES.has(file.type.toLowerCase())) {
      setError('Only PNG, JPG, WebP, or GIF image files are allowed.');
      return;
    }

    if (file.size >= MAX_UPLOAD_IMAGE_BYTES) {
      const kb = (file.size / 1024).toFixed(2);
      setError(`Selected file is ${kb} KB. Uploaded images must be less than 10 KB.`);
      setOversizedFile(file);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChange(reader.result);
      }
    };
    reader.onerror = () => setError('Failed to read selected image file.');
    reader.readAsDataURL(file);
  };

  const handleCompress = async () => {
    if (!oversizedFile) return;
    setCompressing(true);
    setError('');
    try {
      const compressed = await compressImageUnder10Kb(oversizedFile);
      onChange(compressed);
      setOversizedFile(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Compression failed.');
    } finally {
      setCompressing(false);
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <label className="block text-xs font-semibold text-[#050E1F]">{label}</label>
        <span className="font-mono text-[11px] text-slate-500">
          {uploadedBytes !== null
            ? `${(uploadedBytes / 1024).toFixed(2)} KB (< 10 KB)`
            : 'Max upload: < 10 KB'}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <input
          type="text"
          value={value.startsWith('data:') ? '[Uploaded image < 10 KB]' : value}
          onChange={(e) => {
            setError('');
            setOversizedFile(null);
            onChange(e.target.value);
          }}
          readOnly={value.startsWith('data:')}
          placeholder={placeholder}
          className="flex-1 min-w-[180px] h-10 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-xs text-[#050E1F] focus:border-[#146EF5] focus:bg-white focus:outline-none"
        />

        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          className="hidden"
          onChange={(e) => {
            handleFilePick(e.target.files?.[0]);
            e.target.value = '';
          }}
        />

        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="inline-flex items-center gap-1.5 h-10 px-3 rounded-xl border border-slate-200 bg-white hover:border-[#146EF5] text-xs font-semibold text-[#050E1F] cursor-pointer whitespace-nowrap"
        >
          <Upload className="w-3.5 h-3.5 text-[#146EF5]" />
          <span>Upload (&lt; 10 KB)</span>
        </button>

        {value && (
          <button
            type="button"
            onClick={() => {
              onChange('');
              setError('');
              setOversizedFile(null);
            }}
            aria-label="Clear image"
            className="inline-flex items-center justify-center h-10 w-10 rounded-xl border border-slate-200 text-slate-500 hover:text-red-600 hover:border-red-200 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {error && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-700">
          <span>{error}</span>
          {oversizedFile && (
            <button
              type="button"
              onClick={handleCompress}
              disabled={compressing}
              className="inline-flex items-center gap-1 rounded-lg bg-[#050E1F] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#146EF5] cursor-pointer"
            >
              <Sparkles className="w-3 h-3" />
              <span>{compressing ? 'Compressing...' : 'Auto-Compress < 10 KB'}</span>
            </button>
          )}
        </div>
      )}

      {value && !compact && (
        <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-2">
          <img
            src={value}
            alt="Preview"
            className="w-16 h-12 rounded-lg object-cover bg-[#050E1F] shrink-0"
          />
          <div className="min-w-0 flex-1 text-xs text-slate-600 truncate flex items-center gap-1.5">
            <ImageIcon className="w-3.5 h-3.5 text-[#146EF5] shrink-0" />
            <span className="truncate">
              {uploadedBytes !== null
                ? `Embedded image · ${(uploadedBytes / 1024).toFixed(2)} KB`
                : value}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
