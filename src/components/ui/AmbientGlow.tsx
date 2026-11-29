interface AmbientGlowProps {
  color?: "cyan" | "purple";
  className?: string;
}

export function AmbientGlow({ color = "purple", className = "" }: AmbientGlowProps) {
  const bg =
    color === "cyan"
      ? "bg-[radial-gradient(circle,rgba(61,222,237,0.18)_0%,rgba(61,222,237,0)_70%)]"
      : "bg-[radial-gradient(circle,rgba(189,0,255,0.22)_0%,rgba(80,37,95,0.12)_40%,rgba(14,6,23,0)_70%)]";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute rounded-full blur-3xl ${bg} ${className}`}
    />
  );
}
