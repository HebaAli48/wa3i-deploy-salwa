import React, { useState, useEffect } from "react";
import Ellipse from "../assets/images/Ellipse.png";

import EllipseHeader from "../components/EllipseHeader";

import LatestEventSliderSec1 from "../components/eventsComponents/LatestEventSliderSec1";
import AllEventsSliderSec2 from "../components/eventsComponents/AllEventsSliderSec2";
import CalenderSec3 from "./../components/eventsComponents/CalenderSec3";

const Events = () => {
  // State for controlling the visibility of the popup
  const [isPopupOpen, setPopupOpen] = useState(false);

  // Function to open the popup
  const openPopup = () => {
    setPopupOpen(true);
  };

  // Function to close the popup
  const closePopup = () => {
    setPopupOpen(false);
  };

  return (
    <div className="flex flex-col ">
      {/* Header component with title and Ellipse image */}
      <div className="">
        <EllipseHeader title="آخر الفعاليات" ellipse={Ellipse} />
      </div>
      {/* First section with a carousel */}
      <div className="">
        <LatestEventSliderSec1 />
      </div>
      {/* Second section with another carousel */}
      <div className="">
        <AllEventsSliderSec2 />
      </div>
      {/* Third section with a background image */}
      <div className="">
        <CalenderSec3 />
      </div>
    </div>
  );
};

export default Events;
