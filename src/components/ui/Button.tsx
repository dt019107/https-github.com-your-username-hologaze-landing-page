import React from "react";

type ButtonVariant = "primary" | "secondary" | "outline" | "slider";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  href?: string;
  children: React.ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[#3DDEED] text-[#182627] hover:bg-[#5ae7f4] active:scale-[0.98] shadow-[0_20px_24.5px_rgba(61,222,237,0.17)] px-6 py-4 rounded-[4px] font-medium text-[18px] inline-flex items-center justify-center gap-6 transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
  secondary:
    "bg-[rgba(61,222,237,0.1)] text-[#3DDEED] hover:bg-[rgba(61,222,237,0.18)] active:scale-[0.98] px-6 py-4 rounded-[4px] font-medium text-[18px] inline-flex items-center justify-center gap-6 transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
  outline:
    "bg-transparent border border-white/20 text-white hover:border-[#3DDEED]/60 hover:bg-white/5 active:scale-[0.98] px-6 py-4 rounded-[4px] font-medium text-[18px] inline-flex items-center justify-center gap-3 transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
  slider:
    "size-[56px] rounded-[4px] bg-[rgba(61,222,237,0.1)] text-[#3DDEED] hover:bg-[#3DDEED] hover:text-[#182627] active:scale-[0.96] inline-flex items-center justify-center transition-all duration-200 cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed",
};

export function Button({
  variant = "primary",
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={props.type ?? "button"}
      className={`${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
