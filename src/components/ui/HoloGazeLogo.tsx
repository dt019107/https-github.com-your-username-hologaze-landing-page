import Link from "next/link";

interface HoloGazeLogoProps {
  className?: string;
}

export function HoloGazeLogo({ className = "" }: HoloGazeLogoProps) {
  return (
    <Link
      href="/"
      className={`inline-flex items-baseline gap-0.5 font-[family-name:var(--font-brand)] text-[20px] font-bold tracking-tight select-none ${className}`}
      aria-label="HoloGaze Home"
    >
      <span className="text-[#3DDEED]">Holo</span>
      <span className="text-white">Gaze</span>
      <span className="inline-block size-1 bg-[#3DDEED] ml-0.5" aria-hidden="true" />
    </Link>
  );
}
