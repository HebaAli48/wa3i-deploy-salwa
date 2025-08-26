import React from "react";
const Tag = ({ classname, text }) => {
  return (
    <div
      className={`rounded-[35px] text-white px-2 md:px-3 py-1 ${classname} font-bold  text-center`}
    >
      {text}
    </div>
  );
};

export default Tag;
