import React, { useState } from "react";
import CoursesPopup from "../components/CoursesPopup";
import SourceAndSupportLayOut from "./../components/sourcesAndSupport/SourceAndSupportLayOut";
import Courses from "../components/sourcesAndSupport/coursesComponents/Courses";
import RelatedCourses from "../components/sourcesAndSupport/coursesComponents/RelatedCourses";
import EllipseHeader from "../components/EllipseHeader";
import Ellipse from "../assets/images/Ellipse.png";

const TrainingCourses = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleClick = () => {
    // Your logic for handling SVG click
    handleOpenModal();
  };
  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };
  const LeftSideMenuItems = ["فئة ", "فئة ", "فئة ", "فئة ", "فئة "];
  return (
    <div className="flex flex-col">
      <EllipseHeader ellipse={Ellipse} title="كورسات تدريبية" />

      <CoursesPopup
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      ></CoursesPopup>
      <Courses />
      <RelatedCourses handleClick={handleClick} />
    </div>
  );
};

export default TrainingCourses;
