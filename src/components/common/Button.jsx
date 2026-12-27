import React from "react";

const Button = ({
  onclick,
  onClick,
  children,
  className = "",
  type = "button",
  disabled = false,
  ...props
}) => {
  return (
    <button
      type={type}
      onClick={onClick || onclick}
      disabled={disabled}
      className={`
        cursor-pointer
        py-3 md:py-4
        px-6 md:px-12
        w-full md:w-auto
        rounded-[6px]
        text-white
        bg-[#DB4444]
        text-sm md:text-base
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
