import React, { useState } from "react";

const RadioInput = ({
  name,
  onChange,
  gender,
  className,
  checked,
  choices,
}) => {
  return (
    <div className="relative flex items-center justify-between mx-auto w-full ">
      {choices.map(
        (
          choice,
          index // Added parentheses to start map function
        ) => (
          <div key={index} className="flex items-center gap-2">
            <label
              className="font-medium text-[15px] lg:text-[20px] text-primary"
              htmlFor={`${name}-${index}`} // Added index to make ID unique
            >
              {choice}
            </label>
            <input
              type="radio"
              name={name}
              id={`${name}-${index}`} // Added index to make ID unique
              value={choice}
              checked={choice === gender} // Check if the choice is the currently selected one
              onChange={onChange}
              className={`rounded-full h-5 w-5 ${className} appearance-none border-2 border-neutral-300 outline-none checked:border-primary checked:bg-primary hover:cursor-pointer focus:ring-0 focus:ring-offset-0`}
            />
          </div>
        )
      )}
    </div>
  );
};

export default RadioInput;
