import React, { useEffect } from "react";
import SearchBar from "./SearchBar";
import SignInButton from "./SignInButton";
import Logo from "../../UI/Logo";
import { useLocation } from "react-router-dom";
import useAuthenticate from "../../../utils/useAuthenticate";
import LogoutButton from "./LogoutButton";
import CreateImportantTopicButton from "../../UI/CreateImportantTopicButton";
const SignInSearchHeader = () => {
  const { pathname } = useLocation();
  // useEffect(() => {
  //   console.log(pathname);
  // }, []);
  const { token, isAdmin, isEDITOR } = useAuthenticate();

  return (
    <div className={` `}>
      <div className="flex flex-col lg:flex-row items-center justify-center lg:justify-between h-fit lg:h-[70px] px-20 py-2 z-30 relative  bg-white shadow-lg rounded-b-3xl dark:bg-white ">
        <div className=" ">
          <Logo />
        </div>
        <div className="flex flex-col sm:flex-row items-start justify-center sm:justify-between gap-5 lg:gap-24 ">
          <SearchBar />
          {/* {(isAdmin || isEDITOR) && <CreateImportantTopicButton />} */}
          {token ? <LogoutButton /> : <SignInButton />}
        </div>
      </div>
    </div>
  );
};

export default SignInSearchHeader;
