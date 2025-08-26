import React, { useState } from "react";

const CheckBox = ({ label, className, labelWidth, checked, handleChange }) => {
  return (
    <div className="relative flex items-center justify-between w-24 lg:w-28  ">
      {label && (
        <label
          className="font-medium text-[15px] lg:text-[20px] text-primary"
          htmlFor={label}
          style={{ width: labelWidth }}
        >
          {label}
        </label>
      )}
      <input
        type="checkbox"
        id={label}
        checked={checked}
        onChange={(e) => handleChange(e, label)}
        className={`rounded-md h-5 w-5 ${className} appearance-none border-2 border-neutral-300 outline-none checked:border-primary checked:bg-primary hover:cursor-pointer focus:ring-0 focus:ring-offset-0`}
      />
    </div>
  );
};

export default CheckBox;
