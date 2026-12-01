import { useId, useRef, useState } from 'react';
import { CloudUpload, FileSpreadsheet, X } from 'lucide-react';

export interface FileUploadDropzoneProps {
  /** Optional input element id (falls back to a generated accessible id) */
  id?: string;
  /** Label displayed above the dropzone */
  label?: string;
  /** Accessible aria-label when label is hidden or omitted */
  ariaLabel?: string;
  /** Currently selected file (controlled) */
  file: File | null;
  /** Callback fired when a valid file is selected or removed */
  onFileChange: (file: File | null) => void;
  /** Accepted file extensions / MIME types */
  accept?: string;
  /** Maximum allowed file size in megabytes */
  maxSizeMB?: number;
  /** Primary call-to-action prompt text inside the dropzone */
  title?: string;
  /** Helper subtitle text inside the dropzone */
  subtitle?: string;
  /** Custom CSS classes for the label element */
  labelClassName?: string;
  /** Additional wrapper CSS class names */
  className?: string;
}

/**
 * Reusable dashed file-upload dropzone component with click-to-browse,
 * drag-and-drop support, file size validation, and selected-file preview card.
 */
export function FileUploadDropzone({
  id,
  label,
  ariaLabel = 'Upload document file',
  file,
  onFileChange,
  accept = '.pdf,.xlsx,.xls,.doc,.docx,.dwg,.dxf,.zip',
  maxSizeMB = 25,
  title = 'Click to browse or drop your document here',
  subtitle,
  labelClassName = 'block font-[var(--font-body)] text-[12px] sm:text-[13px] font-semibold text-[#1e293b]',
  className = '',
}: FileUploadDropzoneProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [fileError, setFileError] = useState<string | null>(null);

  const helperText =
    subtitle ?? `PDF, Excel, Word, or CAD zip up to ${maxSizeMB}MB`;

  const validateAndSelectFile = (incoming: File | undefined) => {
    if (!incoming) return;
    if (incoming.size > maxSizeMB * 1024 * 1024) {
      setFileError(`File size exceeds the ${maxSizeMB}MB limit.`);
      return;
    }
    setFileError(null);
    onFileChange(incoming);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    validateAndSelectFile(e.target.files?.[0]);
  };

  const handleDrop = (e: React.DragEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setIsDragging(false);
    validateAndSelectFile(e.dataTransfer.files?.[0]);
  };

  const handleRemove = () => {
    setFileError(null);
    onFileChange(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className={className}>
      {label ? (
        <label htmlFor={inputId} className={labelClassName}>
          {label}
        </label>
      ) : null}

      <input
        ref={fileInputRef}
        id={inputId}
        type="file"
        accept={accept}
        onChange={handleInputChange}
        className="sr-only"
        aria-label={label ? undefined : ariaLabel}
      />

      {file ? (
        <div
          className={`${label ? 'mt-1.5' : ''} flex items-center justify-between gap-3 rounded-[8px] border border-[#cbd5e1] bg-white px-3.5 py-3 shadow-2xs`}
        >
          <div className="flex items-center gap-2.5 overflow-hidden">
            <FileSpreadsheet className="size-5 shrink-0 text-[#17227c]" />
            <div className="truncate font-[var(--font-body)]">
              <p className="truncate text-[12.5px] font-semibold text-[#0f172a]">
                {file.name}
              </p>
              <p className="text-[11px] text-[#64748b]">
                {file.size >= 1024 * 1024
                  ? `${(file.size / (1024 * 1024)).toFixed(2)} MB`
                  : `${Math.max(1, Math.round(file.size / 1024))} KB`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleRemove}
            aria-label="Remove attached file"
            title="Remove file"
            className="flex size-7 shrink-0 items-center justify-center rounded-full text-[#64748b] transition-colors hover:bg-[#f1f5f9] hover:text-red-600 cursor-pointer"
          >
            <X className="size-4" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`${label ? 'mt-1.5' : ''} flex w-full flex-col items-center justify-center rounded-[8px] border-2 border-dashed px-4 py-5 text-center transition-colors cursor-pointer ${
            isDragging
              ? 'border-[#17227c] bg-[#edf2fc]'
              : 'border-[#cbd5e1] bg-white hover:border-[#17227c]'
          }`}
        >
          <CloudUpload className="size-6 text-[#17227c]" strokeWidth={2} />
          <span className="mt-1.5 font-[var(--font-body)] text-[13px] font-semibold text-[#0f172a]">
            {title}
          </span>
          <span className="mt-0.5 font-[var(--font-body)] text-[11.5px] text-[#64748b]">
            {helperText}
          </span>
        </button>
      )}

      {fileError ? (
        <p className="mt-1 font-[var(--font-body)] text-[11.5px] text-red-600">
          {fileError}
        </p>
      ) : null}
    </div>
  );
}
