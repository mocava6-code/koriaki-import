import Image from "next/image";

const sizes = {
  sm: { w: 120, h: 33 },
  md: { w: 150, h: 41 },
  lg: { w: 190, h: 52 },
  xl: { w: 240, h: 65 },
};

export function Logo({
  size = "md",
  className = "",
}: {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}) {
  const { w, h } = sizes[size];
  return (
    <Image
      src="/img/logo-horizontal-cropped.png"
      alt="Koriaki Import"
      width={w}
      height={h}
      className={`object-contain ${className}`}
      priority
    />
  );
}

/** Kept for backward compatibility — renders the same image */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/img/LOGO-HORIZONTAL.png"
      alt="Koriaki Import"
      width={48}
      height={48}
      className={`object-contain ${className}`}
      priority
    />
  );
}
