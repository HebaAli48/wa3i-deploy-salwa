import React from "react";

const SegmentPath = ({ index, totalSegments, color }) => {
  const anglePerSegment = (2 * Math.PI) / totalSegments;
  const startAngle = index * anglePerSegment - Math.PI / 2;
  const endAngle = startAngle + anglePerSegment;

  const x = 16;
  const y = 16;
  const radius = 15;
  const largeArcFlag = anglePerSegment > Math.PI ? 1 : 0;

  const startX = x + radius * Math.cos(startAngle);
  const startY = y + radius * Math.sin(startAngle);
  const endX = x + radius * Math.cos(endAngle);
  const endY = y + radius * Math.sin(endAngle);

  const pathData = `
    M ${x} ${y}
    L ${startX} ${startY}
    A ${radius} ${radius} 0 ${largeArcFlag} 1 ${endX} ${endY}
    Z
  `;

  return <path d={pathData} fill={color} />;
};

const SegmentedSVGIcon = ({ segments }) => {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      xmlns="http://www.w3.org/2000/svg"
    >
      {segments.map((segment, index) => (
        <SegmentPath
          key={index}
          index={index}
          totalSegments={segments.length}
          color={segment.color}
        />
      ))}
    </svg>
  );
};

export { SegmentedSVGIcon };
