import Image from "next/image";
import { Image as ImageIcon } from "lucide-react";

interface ImagePlaceholderProps {
  width: number;
  height: number;
  alt: string;
  className?: string;
  label?: string;
}

/**
 * Placeholder d'image clairement identifié.
 * À remplacer par des photographies réelles de SYNERGIE SARL.
 * Jamais présenté comme une photo réelle du point de vente.
 */
export function ImagePlaceholder({
  width,
  height,
  alt,
  className,
  label = "Image à remplacer par une photo réelle",
}: ImagePlaceholderProps) {
  return (
    <div
      className={className}
      style={{ width, height, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}
    >
      <Image
        src="/images/placeholder.svg"
        alt={alt}
        width={width}
        height={height}
        className="w-full h-full object-cover text-zinc-400"
        placeholder="blur"
        blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZWZlZmVmIi8+PHBhdGggZD0iTTE2IDIwaC00aDQiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2NjYyIgc3Ryb2tlLXdpZHRoPSIyIi8+PC9zdmc+"
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-black/20 p-2 text-center text-xs text-zinc-200 pointer-events-none">
        <ImageIcon className="h-4 w-4 opacity-50" />
        <span className="font-medium">{label}</span>
      </div>
    </div>
  );
}
