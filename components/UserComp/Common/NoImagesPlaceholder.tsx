import { FiImage } from "react-icons/fi";

interface NoImagesPlaceholderProps {
  className?: string;
  compact?: boolean;
}

export default function NoImagesPlaceholder({
  className = "",
  compact = false,
}: NoImagesPlaceholderProps) {
  return (
    <div
      className={`w-full h-full flex flex-col items-center justify-center bg-slate-100 text-slate-400 select-none ${
        compact ? "gap-0.5 p-1" : "gap-1.5 p-3"
      } ${className}`}
    >
      <FiImage
        className={compact ? "w-4 h-4 shrink-0" : "w-6 h-6 shrink-0"}
        aria-hidden="true"
      />
      <span
        className={`font-sans font-semibold text-center leading-tight ${
          compact ? "text-[10px]" : "text-xs"
        }`}
      >
        No Images
      </span>
    </div>
  );
}
