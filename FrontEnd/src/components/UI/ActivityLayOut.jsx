import React, { useState } from "react";
import Ellipse from "../../assets/images/Ellipse.png";
import EllipseHeader from "./../EllipseHeader";
import ActivityMainContent from "./ActivityMainContent";
import ActivityArchive from "./ActivityArchive";

const ActivityLayOut = ({
  headerTitle,
  describtion,
  image,
  title,
  archivedActivities,
}) => {
  // State to manage the visibility of the LatestNewsPopUp component
  const [isPopupOpen, setPopupOpen] = useState(false);

  // Function to open the LatestNewsPopUp component
  const openPopup = () => {
    setPopupOpen(true);
  };

  // Function to close the LatestNewsPopUp component
  const closePopup = () => {
    setPopupOpen(false);
  };
  return (
    <>
      {/* Header component with navigation items */}
      <EllipseHeader ellipse={Ellipse} title={headerTitle} />
      <div className="flex flex-col items-center">
        {/* Main content of the Competitions page */}
        <ActivityMainContent
          describtion={describtion}
          closePopup={closePopup}
          isPopupOpen={isPopupOpen}
          image={image}
        />

        {/* Archive section */}
        <ActivityArchive
          title={title}
          openPopup={openPopup}
          archivedActivities={archivedActivities}
        />
      </div>
    </>
  );
};

export default ActivityLayOut;
