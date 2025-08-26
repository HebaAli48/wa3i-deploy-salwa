import React from "react";
import WhatAreWeDoing from "../components/homeComponents/whatAreWeDoing/WhatAreWeDoing";
import Risks from "../components/homeComponents/risks/Risks";
import SupportServices from "../components/homeComponents/supportServices/SupportServices";
import LasetestEvents from "../components/homeComponents/lastestEvents/LasetestEvents";
import QuickMenu from "../components/homeComponents/quickMenu/QuickMenu";
import HeroIconCarousel from "../components/homeComponents/heroIcon/HeroIconCarousel";

const Home = () => {
  return (
    <>
      <div>
        {/* Section 1: HeroIcon */}
        {/* <HeroIcon /> */}
        <HeroIconCarousel />
        {/* Section 2: Pillars */}
        <WhatAreWeDoing />
        {/* Section 3: Cybersecurity Threats Carousel */}
        <Risks />

        {/* Section 4: Support Services */}
        <SupportServices />

        {/* Section 5: Latest Events */}
        <LasetestEvents />
        {/* Section 6: Quick Links */}
        <QuickMenu />
      </div>{" "}
    </>
  );
};

export default Home;
