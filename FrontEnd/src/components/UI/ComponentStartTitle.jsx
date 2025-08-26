import React from "react";

const ComponentStartTitle = ({ title, className = "" }) => {
  return (
    <div
      className={`border-2 border-black font-extrabold text-3xl text-right ${className}`}
    >
      {title}
    </div>
  );
};

export default ComponentStartTitle;
