import React from "react";

const PageStartTitle = ({
  ellipse,

  title,
}) => {
  return (
    <>
      <div className="relative -z-40">
        {/* Title for the main section */}
        <p className="absolute   -top-[11.5rem] lg:-top-[8.5rem]  right-[40%] text-center text-primary font-extrabold text-3xl">
          {title}
        </p>
      </div>
    </>
  );
};

export default PageStartTitle;
