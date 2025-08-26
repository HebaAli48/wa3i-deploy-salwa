import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom"; // Ensure the correct import path
import { Primary } from "../../utils/Colors";

const SideBar = ({ title, items, handleTabNavigation, color = Primary }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  useEffect(() => {
    console.log(color);
  }, []);

  return (
    <>
      <h2
        className={`py-3 bg-[${color}] text-white text-base font-semibold  w-full text-center  border-1 border-[${color}] rounded-t-2xl shadow-lg`}
      >
        {title}{" "}
      </h2>
      <div className="flex flex-col  w-full rounded-b-2xl border-x-2  border-b-2 border-slate-100 shadow-md ">
        {items.map((item) => (
          <span
            key={item.id}
            onClick={() => handleTabNavigation(item)}
            className={`cursor-pointer py-3  px-3 hover:bg-slate-100 ${
              id == item.id
                ? `  bg-slate-50 text-[${color}] text-lg font-semibold   `
                : ` text-base   `
            }
            
            `}
          >
            {item.topicTitle}
          </span>
        ))}
      </div>
    </>
  );
};

export default SideBar;
