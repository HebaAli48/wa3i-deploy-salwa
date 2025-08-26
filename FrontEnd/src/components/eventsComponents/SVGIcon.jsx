// import React, { useId } from "react";

// export const SVGIcon = ({ colors, width = 37, height = 42 }) => {
//   const gradientId = useId(); // React's built-in ID generator

//   const gradientColors = Array.isArray(colors) ? colors : [colors || "#000000"];

//   return (
//     <svg
//       width={width}
//       height={height}
//       viewBox="0 0 44 49"
//       fill="none"
//       xmlns="http://www.w3.org/2000/svg"
//       className="ps-2 me-2"
//     >
//       <defs>
//         <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
//           {gradientColors.map((color, index) => (
//             <stop
//               key={index}
//               offset={`${(index / (gradientColors.length - 1)) * 100}%`}
//               stopColor={color}
//             />
//           ))}
//         </linearGradient>
//       </defs>
//       <path
//         d="M22.0005 0.347656L37.1586 2.18409C40.4521 2.18409 43.1221 4.8545 43.1221 8.14796V27.5303C43.1221 39.1953 33.6657 48.6519 22.0005 48.6519C10.3353 48.6519 0.878906 39.1953 0.878906 27.5303V8.14796C0.878906 4.8545 3.54889 2.18409 6.84241 2.18409L22.0005 0.347656Z"
//         fill={colors[0]}
//       />
//     </svg>
//   );
// };
import React from "react";

export const SVGIcon = ({ colors, width = 40, height = 45 }) => {
  const fillColor = Array.isArray(colors) ? colors[0] : colors || "#000000";

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 44 49"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="ps-2 me-2 "
    >
      <path
        d="M22.0005 0.347656L37.1586 2.18409C40.4521 2.18409 43.1221 4.8545 43.1221 8.14796V27.5303C43.1221 39.1953 33.6657 48.6519 22.0005 48.6519C10.3353 48.6519 0.878906 39.1953 0.878906 27.5303V8.14796C0.878906 4.8545 3.54889 2.18409 6.84241 2.18409L22.0005 0.347656Z"
        fill={fillColor}
      />
    </svg>
  );
};
