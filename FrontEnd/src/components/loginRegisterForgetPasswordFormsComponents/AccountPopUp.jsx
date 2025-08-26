import React, { useState, useEffect } from "react";
import Modal from "react-modal";
import Input from "../UI/Input";
import Button from "../Button";
import Logo from "../UI/Logo";
import LoginForm from "./LoginForm";
import { Account } from "../../utils/Icons";
import SignUpForm from "./SignUpForm";
import ForgetPasswordForm from "./ForgetPasswordForm";
import ChooseProfilePic from "./ChooseProfilePic";

const AccountPopUp = ({ index, isOpen, closeModal, setIsModalOpen }) => {
  const [item1, setItem] = useState(2);
  const [userId, setUserId] = useState(null);
  const [token, setToken] = useState(null);

  useEffect(() => {
    if (isOpen) {
      setItem(index);
    } else {
      setItem(2); // Reset to login form when modal closes
    }
  }, [index, isOpen]);

  const handleIndex = (index, id = null, token = null) => {
    setItem(index);
    if (id) {
      setUserId(id);
      setToken(token);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={closeModal}
      className="fixed inset-0 z-50 flex items-center justify-center h-fit w-fit m-auto"
      overlayClassName="fixed z-50 inset-0 bg-gray-500 bg-opacity-50"
      ariaHideApp={false}
      shouldCloseOnOverlayClick
      shouldCloseOnEsc
    >
      <div className="bg-white p-8 rounded-[35px] shadow-slate-500 shadow-lg m-auto mt-2">
        {item1 === 2 && (
          <LoginForm handleIndex={handleIndex} closeModal={closeModal} />
        )}
        {item1 === 3 && (
          <SignUpForm handleIndex={handleIndex} closeModal={closeModal} />
        )}
        {item1 === 4 && (
          <ForgetPasswordForm
            handleIndex={handleIndex}
            closeModal={closeModal}
          />
        )}
        {item1 === 1 && (
          <ChooseProfilePic
            handleIndex={handleIndex}
            closeModal={closeModal}
            userId={userId}
            token={token}
          />
        )}
      </div>
    </Modal>
  );
};

export default AccountPopUp;
