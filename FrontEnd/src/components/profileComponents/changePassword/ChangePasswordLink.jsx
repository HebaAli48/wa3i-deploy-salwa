import React, { useState, useContext } from "react";
import ChangePasswordModal from "./ChangePasswordModal";
import { translations } from "../../../utils/localization";
// Main Link Button Component
const ChangePasswordLink = ({ className, title }) => {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setShowModal(true)}
        className={className}
      >
        {title}{" "}
      </button>

      <ChangePasswordModal
        isOpen={showModal}
        onRequestClose={() => setShowModal(false)}
      />
    </>
  );
};

export default ChangePasswordLink;
