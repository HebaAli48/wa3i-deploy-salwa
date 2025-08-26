// src/components/MultiColorDot.jsx
import React from "react";

const MultiColorDot = ({ colors }) => {
  if (!colors.length) return null;

  // If only one color, render single block
  if (colors.length === 1) {
    return (
      <div
        className="w-6 h-6 rounded-full"
        style={{ backgroundColor: colors[0] }}
      />
    );
  }

  return (
    <div className="w-6 h-6 flex overflow-hidden rounded-full">
      {colors.map((color, index) => (
        <div
          key={index}
          className="flex-1 h-full"
          style={{ backgroundColor: color }}
        />
      ))}
    </div>
  );
};

export default MultiColorDot;
