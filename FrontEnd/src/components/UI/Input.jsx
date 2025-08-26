import React, { useState, useRef } from "react";

const Input = React.forwardRef(
  (
    {
      onChange,
      placeholder,
      label,
      className,
      type = "text",
      id,
      error,
      ...rest
    },
    ref
  ) => {
    const handleChange = () => {
      // if (onChange) {
      //   onchange();
      // }
    };
    return (
      <div className="relative">
        {label && (
          <label
            className="absolute bottom-16 right-0 m-2 font-bold text-[15px] lg:text-[24px] text-primary text-right"
            htmlFor={id}
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={id}
          type={type}
          onChange={handleChange}
          placeholder={placeholder}
          className={`pr-4 ${className} placeholder-[#707070] ${
            error
              ? "border-red-500 focus:border-red-500"
              : "border-primary focus:border-primary"
          } rounded-3xl border-2 text-right px-2 py-2 p-auto`}
          {...rest}
        />
        <div
          className={`transition-all duration-300 ease-in-out ${
            error ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
          }`}
        >
          {error && (
            <p className="text-red-500 mx-auto lg:text-base sm:text-sm text-[10px]">
              {error}
            </p>
          )}
        </div>
      </div>
    );
  }
);

export default Input;
