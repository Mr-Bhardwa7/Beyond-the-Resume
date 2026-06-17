import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  hoverable?: boolean;
  rounded?: "default" | "lg";
}

export const Card: React.FC<CardProps> = ({
  children,
  hoverable = false,
  rounded = "default",
  className = "",
  ...props
}) => {
  const roundedClass = rounded === "lg" ? "rounded-lg" : "rounded-default";
  
  const hoverClass = hoverable
    ? "hover:bg-[#f4ece8]/50 transition-colors duration-150 cursor-pointer"
    : "";

  return (
    <div
      className={`border border-[#e7e5e4] bg-surface ${roundedClass} ${hoverClass} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
