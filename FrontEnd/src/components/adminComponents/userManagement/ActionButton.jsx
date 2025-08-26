import React from "react";

const ActionButton = ({
  onClick,
  variant = "primary",
  children,
  className = "",
  icon: Icon,
  fullWidth = false,
  type = "button",
  disabled = false,
}) => {
  const variants = {
    primary: "bg-blue-600 hover:bg-blue-700 text-white focus:ring-blue-500",
    secondary:
      "bg-gray-100 hover:bg-gray-200 text-gray-700 focus:ring-gray-500",
    success: "bg-green-600 hover:bg-green-700 text-white focus:ring-green-500",
    warning:
      "bg-orange-500 hover:bg-orange-600 text-white focus:ring-orange-400",
    danger: "bg-red-600 hover:bg-red-700 text-white focus:ring-red-500",
  };

  return (
    <button
      onClick={onClick}
      type={type}
      disabled={disabled}
      className={`py-3 px-4 rounded-lg font-medium transition-all duration-200 flex items-center
        hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-offset-2 gap-3
        ${variants[variant]} ${fullWidth ? "w-full" : ""} ${className}
        ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
    >
      {Icon && <Icon className="h-5 w-5 flex-shrink-0" />}
      <span className="text-center flex-grow">{children}</span>
    </button>
  );
};

export default ActionButton;
