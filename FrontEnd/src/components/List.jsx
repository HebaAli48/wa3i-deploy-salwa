import React from "react";

// Navbar with Elipsee and title
const List = ({ latestNews }) => {
  return (
    <>
      {latestNews.map((item, index) => (
        <ul className="list-disc  rtl">
          <li key={index} className="marker-red pb-6">
            <p className="   font-normal line-clamp-2 text-[15px] leading-[41px] text-[#666666]">
              {item}
            </p>
          </li>
        </ul>
      ))}
    </>
  );
};

export default List;
