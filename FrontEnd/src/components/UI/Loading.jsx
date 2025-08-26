import React from "react";

const Loading = () => {
  return (
    <div className="flex justify-center items-center h-40 w-full">
      <div className="inline-block  " role="status">
        {/* spinner */}
        <svg
          width="100"
          height="100"
          viewBox="0 0 80 80"
          xmlns="http://www.w3.org/2000/svg"
          className="loading-shield"
        >
          {/* Glowing background effect */}
          <defs>
            <radialGradient
              id="glow"
              cx="50%"
              cy="50%"
              r="50%"
              fx="50%"
              fy="50%"
            >
              <stop offset="0%" stopColor="#2EE5C2" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#2EE5C2" stopOpacity="0" />
            </radialGradient>
            <filter
              id="glow-effect"
              x="-30%"
              y="-30%"
              width="160%"
              height="160%"
            >
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Background glow */}
          <circle
            cx="40"
            cy="40"
            r="38"
            fill="url(#glow)"
            filter="url(#glow-effect)"
          />

          {/* Rotating outer circle with dash animation */}
          {/* <circle
          cx="40"
          cy="40"
          r="36"
          stroke="#2EE5C2"
         strokeWidth="2"
          fill="none"
         strokeDasharray="80 20"
          strokeLinecap="round"
          opacity="0.7"
        >
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 40 40"
            to="360 40 40"
            dur="2s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="stroke-dashoffset"
            values="0;100;0"
            dur="3s"
            repeatCount="indefinite"
          />
        </circle> */}

          {/* Animated shield outline */}
          <path
            d="M20 16L40 12L60 16C64 16 68 20 68 24V44C68 56 56 68 40 68C24 68 12 56 12 44V24C12 20 16 16 20 16Z"
            fill="none"
            stroke="#2EE5C2"
            strokeWidth="2"
            strokeDasharray="60 15"
            strokeLinecap="round"
          >
            <animate
              attributeName="stroke-dashoffset"
              values="0;75;0"
              dur="2s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="opacity"
              values="0.7;1;0.7"
              dur="2.5s"
              repeatCount="indefinite"
            />
          </path>

          {/* Pulsing core with gradient */}
          <defs>
            <radialGradient
              id="core-glow"
              cx="50%"
              cy="50%"
              r="50%"
              fx="50%"
              fy="50%"
            >
              <stop offset="0%" stopColor="#2EE5C2" />
              <stop offset="100%" stopColor="#095EB2" />
            </radialGradient>
          </defs>

          <circle
            cx="40"
            cy="40"
            r="5"
            fill="url(#core-glow)"
            filter="url(#glow-effect)"
          >
            <animate
              attributeName="r"
              values="3;6;3"
              dur="1.5s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="opacity"
              values="0.8;1;0.8"
              dur="1.5s"
              repeatCount="indefinite"
            />
          </circle>

          {/* Subtle inner rings */}
          <circle
            cx="40"
            cy="40"
            r="8"
            stroke="#2EE5C2"
            strokeWidth="1"
            fill="none"
            opacity="0.3"
          >
            <animate
              attributeName="r"
              values="8;12;8"
              dur="3s"
              repeatCount="indefinite"
            />
          </circle>
          <circle
            cx="40"
            cy="40"
            r="15"
            stroke="#2EE5C2"
            strokeWidth="1"
            fill="none"
            opacity="0.2"
          >
            <animate
              attributeName="r"
              values="15;18;15"
              dur="4s"
              repeatCount="indefinite"
            />
          </circle>
        </svg>
        <span className="sr-only">Loading...</span>
      </div>
    </div>
  );
};

export default Loading;
