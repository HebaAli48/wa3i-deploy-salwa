import React from "react";
import { Search } from "../../../utils/Icons";
const SearchBar = () => {
  return (
    <div className=" w-56 h-14  flex  items-center  ">
      <input
        className="w-full  h-10 p-5 outline-none border-0 ring-1 ring-inset focus:ring-inset rounded-3xl focus:ring-2 focus:ring-primary ring-primary  text-right placeholder-[#AEAEAE]"
        placeholder="انا احتاج"
      />
      <div className="z-10 -ml-10 relative left-8">{Search}</div>

      {/* <button className="h-[33px] w-[77px] bg-secondary text-white   rounded-3xl -mr-[85px] z-10 font-bold">
        ابحث
      </button> */}
    </div>
  );
};

export default SearchBar;
