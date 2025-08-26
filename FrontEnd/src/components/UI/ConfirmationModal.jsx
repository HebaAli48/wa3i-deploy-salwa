import React, { useState, useContext } from "react";
import Modal from "react-modal"; // ✅ Import react-modal
import { translations } from "../../utils/localization";
// Set app element for accessibility
Modal.setAppElement("#root");

// Reusable Confirmation Modal Component
const ConfirmationModal = ({ show, onClose, onConfirm, message }) => {
  return (
    <Modal
      isOpen={show}
      onRequestClose={onClose}
      contentLabel="Confirm Action"
      className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-sm mx-auto my-10 shadow-xl text-center"
      overlayClassName="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      // Add these props to allow multiple modals
      ariaHideApp={false}
      shouldCloseOnOverlayClick={true}
    >
      <h3 className="text-lg font-semibold mb-4">
        {translations.confirmation}
      </h3>
      <p className="mb-6 text-gray-700 dark:text-gray-300">{message}</p>
      <div className="flex justify-between gap-4">
        <button
          onClick={onClose}
          className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 dark:border-gray-600"
        >
          {translations.cancel}
        </button>
        <button
          onClick={onConfirm}
          className="px-4 py-2 bg-primary text-white rounded-md hover:bg-blue-600"
        >
          {translations.yes}
        </button>
      </div>
    </Modal>
  );
};
export default ConfirmationModal;
