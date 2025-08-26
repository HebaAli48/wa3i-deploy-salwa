// Importing necessary dependencies and components
import React from "react";
import Activities from "../components/aboutUsComponents/activitiesComponents/Activities";
import Ellipse from "../assets/images/Ellipse.png";
import EllipseHeader from "../components/EllipseHeader";

// Main component for the Activity page
const Activity = () => {
  // JSX structure for the Activity component
  return (
    <>
      {/* Activity cards section */}
      <div className="flex flex-col">
        <EllipseHeader ellipse={Ellipse} title="الأنشطة" />
        <Activities />{" "}
      </div>
    </>
  );
};

// Exporting the component
export default Activity;
