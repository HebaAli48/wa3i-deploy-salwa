import React from "react";
import notFoundImage from "../../assets/images/not2.png"; // Adjust the path as needed

const NotFoundData = ({ data }) => {
  return (
    <div className="flex flex-col items-center justify-center  text-center">
      <img
        src={notFoundImage}
        alt="No data found"
        className="w-48 h-48 mb-4 object-contain"
      />
      <p className="text-gray-500">لا تتوافر{data} حالياً</p>
    </div>
  );
};

export default NotFoundData;
