import React from "react";
import Modal from "react-modal";
import LatestEventContentModal from "./eventsComponents/LatestEventContentModal";

const LatestNewsPopUp = ({ onClose, onOpen, event }) => {
  return (
    <Modal
      isOpen={onOpen}
      onRequestClose={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center h-fit w-fit m-auto rounded-[35px]"
      overlayClassName="fixed z-50 inset-0 bg-gray-500 bg-opacity-50"
      ariaHideApp={false}
      shouldCloseOnOverlayClick
      shouldCloseOnEsc
    >
      <div className="bg-white p-8 rounded-[35px] shadow-slate-500 shadow-md m-auto relative">
        <div
          onClick={onClose}
          className="absolute left-[2rem] top-4 cursor-pointer w-8 h-8 flex items-center justify-center text-[20px] md:text-[30px] hover:bg-secondary hover:text-white text-primary rounded-full p-2 bg-transparent"
        >
          ×
        </div>
        <LatestEventContentModal event={event} />
      </div>
    </Modal>
  );
};

export default LatestNewsPopUp;
