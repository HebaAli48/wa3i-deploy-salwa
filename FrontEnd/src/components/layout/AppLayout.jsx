/* eslint-disable react/prop-types */
import React from "react";

// import Header from "./Header";
// import Footer from "../Footer";
import Footer from "./footer/Footer";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./header/Header";

const AppLayout = () => {
  const { pathname } = useLocation();
  return (
    <div className="  flex flex-col   overflow-x-clip ">
      {/* {pathname !== "/sign-in" && pathname !== "/sign-up" && <Header />} */}
      {/* {pathname !== "/sign-in" && pathname !== "/sign-up" && <Navbar />} */}
      <Header />
      <main className="min-h-[80vh] flex flex-col bg-back-color  ">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default AppLayout;
