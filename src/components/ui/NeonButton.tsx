"use client";

import { ReactNode } from "react";

interface NeonButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
  href?: string;
  type?: "button" | "submit";
}

export default function NeonButton({
  children,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
  href,
  type = "button",
}: NeonButtonProps) {
  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-sm",
    lg: "px-7 py-3.5 text-base",
  };

  const variants = {
    primary: `
      bg-[#f59e0b] hover:bg-[#fbbf24]
      text-[#0b0f17] font-bold
      border border-[#f59e0b]
    `,
    secondary: `
      bg-[#161e2e] hover:bg-[#1e293b]
      border border-[#334155] hover:border-[#64748b]
      text-[#f8fafc] font-semibold
    `,
    outline: `
      bg-transparent
      border-2 border-[#f59e0b]
      text-[#f59e0b] font-semibold
      hover:bg-[#f59e0b] hover:text-[#0b0f17]
    `,
  };

  const baseClasses = `
    inline-flex items-center justify-center gap-2
    rounded-lg cursor-pointer
    transition-colors duration-200
    ${sizes[size]} ${variants[variant]} ${className}
  `;

  if (href) {
    return (
      <a className={baseClasses} onClick={onClick} href={href}>
        {children}
      </a>
    );
  }

  return (
    <button className={baseClasses} onClick={onClick} type={type}>
      {children}
    </button>
  );
}
