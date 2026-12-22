import Image from "next/image";
export function Star({ size = 34 }: { size?: number }) {
  return (
    <Image
      unoptimized
      src="/art/star.svg"
      alt=""
      width={size}
      height={size}
      className="star"
    />
  );
}
export function Art({
  id,
  alt,
  eager = false,
  sizes = "(max-width: 720px) 100vw, 420px",
}: {
  id: string;
  alt: string;
  eager?: boolean;
  sizes?: string;
}) {
  return (
    <Image
      src={"/art/" + id + ".webp"}
      fill
      alt={alt}
      sizes={sizes}
      preload={eager}
    />
  );
}
export function Instagram() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.35" />
      <circle fill="currentColor" stroke="none" cx="17.6" cy="6.6" r="1.24" />
    </svg>
  );
}
