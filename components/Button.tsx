import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "tertiary";
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  children,
  className = "",
  ...props
}) => {
  const baseStyles =
    "inline-flex items-center justify-center transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-primary/40 active:scale-[0.98]";

  const variants = {
    primary:
      "bg-primary hover:bg-primary-container text-white px-5 py-2.5 text-sm font-medium rounded-default border border-[#5516be] tracking-wide",
    secondary:
      "bg-transparent hover:bg-surface-container text-on-surface px-5 py-2.5 text-sm font-medium rounded-default border border-on-surface",
    tertiary:
      "bg-transparent text-on-surface hover:text-primary py-1.5 text-sm font-medium relative group",
  };

  if (variant === "tertiary") {
    return (
      <button className={`${baseStyles} ${variants.tertiary} ${className}`} {...props}>
        {children}
        <span className="absolute bottom-0 left-0 w-full h-[1px] bg-transparent group-hover:bg-primary transition-colors duration-150" />
      </button>
    );
  }

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};
