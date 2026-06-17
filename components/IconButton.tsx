import React from "react";

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  shape?: "square" | "circle";
  children: React.ReactNode;
}

export const IconButton: React.FC<IconButtonProps> = ({
  variant = "secondary",
  shape = "square",
  children,
  className = "",
  ...props
}) => {
  const baseStyles =
    "inline-flex items-center justify-center p-2.5 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-primary/40 active:scale-[0.98]";

  const shapes = {
    square: "rounded-default",
    circle: "rounded-full",
  };

  const variants = {
    primary: "bg-primary hover:bg-primary-container text-white border border-[#5516be]",
    secondary: "bg-transparent hover:bg-surface-container text-on-surface border border-on-surface",
    ghost: "bg-transparent hover:bg-surface-container text-on-surface border border-transparent",
  };

  return (
    <button
      className={`${baseStyles} ${shapes[shape]} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
