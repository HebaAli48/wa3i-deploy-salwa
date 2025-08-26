import React from "react";
import Switcher from "./../../Switcher";

const TargetGroupCategoriesSec2 = ({
  list1,
  list2,
  list3,
  color,
  className,
}) => {
  return (
    <Switcher
      list1={list1}
      list2={list2}
      list3={list3}
      color={color}
      className={className}
    />
  );
};

export default TargetGroupCategoriesSec2;
