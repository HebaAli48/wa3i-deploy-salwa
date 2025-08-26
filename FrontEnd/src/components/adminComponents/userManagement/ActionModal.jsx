import React from "react";
import Modal from "react-modal";
Modal.setAppElement("#root");
const ActionModal = ({ isOpen, onRequestClose, title, children }) => {
  const modalStyles = {
    content: {
      top: "50%",
      left: "50%",
      right: "auto",
      bottom: "auto",
      marginRight: "-50%",
      transform: "translate(-50%, -50%)",
      width: "90%",
      maxWidth: "500px",
      borderRadius: "1rem",
      border: "none",
      padding: 0,
      boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
    },
    overlay: {
      backgroundColor: "rgba(0, 0, 0, 0.6)",
      zIndex: 1000,
      backdropFilter: "blur(4px)",
    },
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      style={modalStyles}
      contentLabel={typeof title === "string" ? title : "Modal"}
    >
      <div className="bg-white rounded-xl">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4">
          {typeof title === "string" ? (
            <h2 className="text-xl font-bold text-white">{title}</h2>
          ) : (
            <h2 className="text-xl font-bold text-white">{title}</h2>
          )}
        </div>
        <div className="p-6">{children}</div>
      </div>
    </Modal>
  );
};

export default ActionModal;
