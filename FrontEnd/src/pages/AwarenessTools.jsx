// Importing necessary dependencies and components
import React from "react";
import CourseRegisterCard from "../components/sourcesAndSupport/awarenessToolsComponents/CourseRegisterCard";
import image from "../assets/images/teen.png";
import SourceAndSupportLayOut from "../components/sourcesAndSupport/SourceAndSupportLayOut";
import LearningResourcesChildren from "../components/sourcesAndSupport/awarenessToolsComponents/LearningResourcesChildren";
import LearningResourcesParent from "../components/sourcesAndSupport/awarenessToolsComponents/LearningResourcesParent";
import LearningResourcesAll from "../components/sourcesAndSupport/awarenessToolsComponents/LearningResourcesAll";
import EllipseHeader from "../components/EllipseHeader";
import Ellipse from "../assets/images/Ellipse.png";

// Main component for the AwarenessTools page
const AwarenessTools = () => {
  // JSX structure for the AwarenessTools component
  return (
    <div className="flex flex-col">
      <EllipseHeader ellipse={Ellipse} title="أدوات توعية تفاعلية" />

      {/* Section for learning resources for children */}

      <LearningResourcesChildren />
      {/* Section for learning resources for parents */}

      <LearningResourcesParent />

      {/* Section for interactive tools for other age groups */}
      <LearningResourcesAll />
    </div>
  );
};

// Exporting the component
export default AwarenessTools;
