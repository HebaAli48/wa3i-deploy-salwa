import ImageTitleTextCard from "./ImageTitleTextCard";
import React, { useState } from "react";
import Button from "./Button";
const Switcher = ({
  list1,
  list2,
  list3,
  color,
  className,
  dropShadow,
  link,
}) => {
  const [currentList, setCurrentList] = useState(1);

  let currentItems;
  if (currentList == 1) {
    currentItems = list1;
  } else if (currentList == 2) {
    currentItems = list2;
  } else {
    currentItems = list3;
  }
  const handleClick = (listIndex) => {
    setCurrentList(listIndex);
  };
  return (
    <>
      <div className="my-20  grid grid-cols-3 gap-5">
        {[1, 2, 3].map((buttonIndex) => (
          <Button
            key={buttonIndex}
            className={`px-3 py-2 w-fit   md:w-36 lg:w-auto mx-1 z-40 text-[10px]  md:text-[14px] lg:text-[20px]  rounded-[35px] font-bold text-center  ${
              currentList === buttonIndex
                ? `bg-[${color}] text-white`
                : `bg-transparent text-[${color}]  hover:outline hover:outline-[${color}] hover:bg-[${color}] hover:bg-opacity-20`
            }`}
            onClick={() => handleClick(buttonIndex)}
          >
            {
              ["المخاطر الألكترونية", "مهارات الحماية", "الدعم و المساندة"][
                buttonIndex - 1
              ]
            }
          </Button>
        ))}
      </div>
      <div
        className={`grid grid-cols-2 lg:grid-cols-3  gap-y-7 gap-x-2 lg:gap-x-20 "
        }`}
      >
        {currentItems.map((item, index) => (
          <ImageTitleTextCard
            image={item.image}
            classname={className}
            link={item.link}
            key={index}
            title={item.title}
            text={item.text}
          />
        ))}
      </div>
    </>
  );
};

export default Switcher;
