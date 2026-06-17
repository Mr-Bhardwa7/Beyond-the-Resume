import React from "react";

interface ChipProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  clickable?: boolean;
}

export const Chip: React.FC<ChipProps> = ({
  children,
  clickable = false,
  className = "",
  ...props
}) => {
  const baseStyles =
    "inline-flex items-center px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary bg-primary/5 rounded-default border border-primary/10 transition-all duration-150";
  
  const clickStyles = clickable
    ? "cursor-pointer hover:bg-primary/10 hover:border-primary/20 active:scale-[0.97] select-none"
    : "";

  return (
    <div className={`${baseStyles} ${clickStyles} ${className}`} {...props}>
      {children}
    </div>
  );
};
