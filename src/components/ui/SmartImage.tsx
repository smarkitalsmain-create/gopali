import Image from "next/image";
import type { ImageKey } from "@/content/images";
import { resolveImage } from "@/lib/images";
import { cn } from "@/lib/utilities";

interface SmartImageProps {
  imageKey: ImageKey;
  className?: string;
  sizes?: string;
  priority?: boolean;
  imgClassName?: string;
}

/**
 * Server component. Shows the photograph when it exists in /public and
 * renders nothing otherwise, so there are never empty frames or broken images.
 * Use hasImage() from lib/images to adapt a layout when a photo is missing.
 * The wrapper must define the size (e.g. aspect ratio) because the image fills it.
 */
export function SmartImage({ imageKey, className, sizes = "100vw", priority, imgClassName }: SmartImageProps) {
  const img = resolveImage(imageKey);
  if (!img.available) return null;
  return (
    <div className={cn(!className?.includes("absolute") && "relative", "overflow-hidden", className)}>
      <Image
        src={img.src}
        alt={img.alt}
        fill
        sizes={sizes}
        priority={priority}
        className={cn("object-cover", imgClassName)}
        style={{ objectPosition: img.objectPosition ?? "50% 50%" }}
      />
    </div>
  );
}
