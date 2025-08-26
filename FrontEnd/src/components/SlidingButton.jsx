import React from "react";
import { useNavigate } from "react-router-dom";
const SlidingButton = ({ color, link, text }) => {
  const navigate = useNavigate();
  return (
    <>
      <button
        onClick={() => navigate(link)}
        className={`flex flex-row lg:-mt-28  items-center justify-between relative group bg-[${color}] w-[300px]   font-bold text-[30px] px-12 py-4 text-2xl rounded-full text-white overflow-hidden`}
      >
        <span
          className={`absolute inset-0  flex flex-row  items-center justify-between bg-white transition-transform   font-bold text-[30px] px-12 py-4  duration-700 text-[${color}] rounded-full ease-in-out border-[${color}] border-2  transform translate-x-full group-hover:translate-x-0`}
        >
          {text}
          <svg
            className="mt-2"
            width="36"
            height="22"
            viewBox="0 0 46 22"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M1.11233 9.69186C1.11285 9.69134 1.11329 9.69073 1.11391 9.69018L10.2824 0.565943C10.9693 -0.117587 12.0802 -0.115037 12.7639 0.571913C13.4476 1.25878 13.4449 2.36975 12.7581 3.05337L6.60234 9.17926H43.7626C44.7317 9.17926 45.5172 9.96478 45.5172 10.9339C45.5172 11.903 44.7317 12.6886 43.7626 12.6886H6.60243L12.758 18.8145C13.4448 19.4981 13.4475 20.6091 12.7639 21.2959C12.0802 21.983 10.9691 21.9853 10.2823 21.3019L1.11382 12.1776C1.11329 12.1771 1.11285 12.1765 1.11224 12.176C0.425015 11.4901 0.427215 10.3755 1.11233 9.69188V9.69186Z"
              fill={color}
            />
          </svg>
        </span>
        {text}
        <svg
          className="mt-2"
          width="36"
          height="22"
          viewBox="0 0 46 22"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M1.11233 9.69186C1.11285 9.69134 1.11329 9.69073 1.11391 9.69018L10.2824 0.565943C10.9693 -0.117587 12.0802 -0.115037 12.7639 0.571913C13.4476 1.25878 13.4449 2.36975 12.7581 3.05337L6.60234 9.17926H43.7626C44.7317 9.17926 45.5172 9.96478 45.5172 10.9339C45.5172 11.903 44.7317 12.6886 43.7626 12.6886H6.60243L12.758 18.8145C13.4448 19.4981 13.4475 20.6091 12.7639 21.2959C12.0802 21.983 10.9691 21.9853 10.2823 21.3019L1.11382 12.1776C1.11329 12.1771 1.11285 12.1765 1.11224 12.176C0.425015 11.4901 0.427215 10.3755 1.11233 9.69188V9.69186Z"
            fill="white"
          />
        </svg>
      </button>
    </>
  );
};

export default SlidingButton;
