import Image from "next/image";
import { photos } from "@/lib/photos";
export function Photo({
  name,
  sizes = "(max-width: 700px) 90vw, 42vw",
  priority = false,
}: {
  name: string;
  sizes?: string;
  priority?: boolean;
}) {
  const key = Object.hasOwn(photos, name) ? name : "feast";
  return (
    <Image
      src={"/images/" + key + ".webp"}
      alt={photos[key].alt}
      fill
      sizes={sizes}
      preload={priority}
      fetchPriority={priority ? "high" : undefined}
      style={{ objectFit: "cover" }}
    />
  );
}
