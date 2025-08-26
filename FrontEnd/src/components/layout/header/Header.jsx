import React from "react";
import Navbar from "./Navbar";
import SignInSearchHeader from "./SignInSearchHeader";
import TargetGroupHeader from "./TargetGroupHeader";

const Header = () => {
  return (
    <>
      <div className=" flex flex-col ">
        <Navbar />
        <SignInSearchHeader />
        <TargetGroupHeader />
      </div>
    </>
  );
};

export default Header;
