import { isGif } from "@/lib/site-data";
import { cn } from "@/lib/utils";

interface ProjectMediaProps {
  src?: string | null;
  alt: string;
  className?: string;
  imageClassName?: string;
  showBadge?: boolean;
  loading?: "eager" | "lazy";
}

export function ProjectMedia({
  src,
  alt,
  className,
  imageClassName,
  showBadge = true,
  loading = "lazy",
}: ProjectMediaProps) {
  const gif = isGif(src);

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-[#181816]",
        className,
      )}
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          className={cn(
            "h-full w-full object-cover",
            imageClassName,
          )}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-[#181816]">
          <span className="site-display text-6xl text-white/15">GD</span>
        </div>
      )}

      {showBadge && gif && (
        <span className="absolute right-4 top-4 z-10 rounded-full bg-black/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur">
          GIF
        </span>
      )}
    </div>
  );
}
