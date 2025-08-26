import React from "react";

const Button = ({ onClick, type, children, className }) => {
  return (
    <button
      onClick={onClick}
      type={type}
      className={` py-2 rounded-3xl  text-[16px]  ${className} hover:scale-[102%] transition-all`}
    >
      {children}
    </button>
  );
};

export default Button;
