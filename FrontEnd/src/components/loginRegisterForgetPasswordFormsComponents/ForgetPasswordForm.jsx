import React, { useState, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import Button from "../Button";
import Logo from "../UI/Logo";
import { Account } from "../../utils/Icons";
import forgetPasswordSchema from "./../../models/ForgetPasswordSchema";
import { userForgetPassword } from "../../apis/userApi";
import { translations } from "../../utils/localization";

const ForgetPasswordForm = ({ closeModal, handleIndex }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setError,
  } = useForm({
    resolver: yupResolver(forgetPasswordSchema),
  });

  const [showResendButton, setShowResendButton] = useState(false);
  const [timer, setTimer] = useState(60); // Start with 60 seconds
  const [showCounter, setShowCounter] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const intervalRef = useRef(null);

  const onSubmit = async (data) => {
    // Prevent submission if timer is running
    if (showCounter) {
      return;
    }

    try {
      setIsSubmitting(true);
      console.log(data);

      const response = await userForgetPassword(data);

      if (response.status === 200) {
        startCountdown();
      }
    } catch (error) {
      console.error("Error sending forget password request:", error);
      // Handle error here - maybe show error message
    } finally {
      setIsSubmitting(false);
    }
  };

  const startCountdown = () => {
    setTimer(60); // Reset timer to 60 seconds
    setShowCounter(true);
    setShowResendButton(false);

    // Clear any existing interval
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    intervalRef.current = setInterval(() => {
      setTimer((prevTimer) => {
        if (prevTimer <= 1) {
          // Timer reached 0
          clearInterval(intervalRef.current);
          setShowCounter(false);
          setShowResendButton(true);
          return 0;
        }
        return prevTimer - 1;
      });
    }, 1000);
  };

  const handleResendClick = async () => {
    // Get the current form data
    const formData = new FormData(document.querySelector("form"));
    const email = formData.get("email");

    if (email) {
      try {
        setIsSubmitting(true);
        const response = await userForgetPassword({ email });

        if (response.status === 200) {
          startCountdown();
        }
      } catch (error) {
        console.error("Error resending:", error);
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  // Cleanup interval on component unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  // Determine if send button should be disabled
  const isSendButtonDisabled = isSubmitting || showCounter;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="relative w-[75vw] sm:w-[60vw] h-fit my-3 max-h-screen overflow-y-auto overflow-x-hidden "
    >
      <div
        onClick={closeModal}
        className="absolute right-5 top-2 cursor-pointer w-8 h-8 flex items-center justify-center text-[30px] hover:bg-secondary hover:text-white text-primary rounded-full p-1 bg-white"
      >
        {" "}
        X{" "}
      </div>
      <div className="flex flex-col w-full gap-y-8 items-center justify-center">
        <div className="lg:mx-36 md:mx-0 mx-0">
          <Logo />
        </div>
        {Account}
        <p className="font-normal text-[30px] lg:text-[34px] text-primary">
          {translations.doYouForgetPassword}{" "}
        </p>
        <div className="w-[290px] lg:w-[420px] flex flex-col gap-5">
          <div className="flex flex-col gap-1">
            <input
              id="email"
              name="email"
              {...register("email", { required: true })}
              className={`w-full pr-4  placeholder-[#707070] ${
                errors.email?.message
                  ? "border-red-500 focus:border-red-500"
                  : "border-primary focus:border-primary"
              } rounded-3xl border-2 text-right px-2 py-2 p-auto`}
              placeholder={translations.email}
            />
            <div
              className={`transition-all duration-300 ease-in-out ${
                errors.email?.message
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 -translate-y-2"
              }`}
            >
              {errors.email?.message && (
                <p className="text-red-500 mx-auto lg:text-base sm:text-sm text-[10px]">
                  {errors.email?.message}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-center items-center gap-2 my-6 w-[290px] lg:w-[420px] mx-auto">
        <Button
          disabled={isSendButtonDisabled}
          type="submit"
          className={`${
            isSendButtonDisabled
              ? "bg-gray-500 cursor-not-allowed"
              : "bg-primary cursor-pointer hover:bg-primary-dark"
          } font-bold text-[15px] lg:text-[18px] text-white rounded-3xl py-2 px-10 transition-all`}
        >
          {isSubmitting ? `${translations.sending}` : `${translations.send}`}
        </Button>

        <div className="flex flex-col items-center gap-2 min-h-[2rem]">
          {showCounter && (
            <div className="text-primary font-medium">
              {translations.sendingAvailableIn} {timer} {translations.second}
            </div>
          )}

          {showResendButton && (
            <Button
              type="button"
              onClick={handleResendClick}
              disabled={isSubmitting}
              className={`text-primary underline-offset-8 underline font-normal text-[16px] ${
                isSubmitting
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:scale-105 transition-all"
              }`}
            >
              {isSubmitting
                ? `${translations.sending}`
                : `${translations.notRecievedReSendAgain}`}
            </Button>
          )}
        </div>

        <Button
          type="button"
          onClick={() => handleIndex(2)}
          className="text-primary underline-offset-[6px] underline font-normal text-[16px] hover:scale-105 transition-all"
        >
          {translations.signIn}
        </Button>
      </div>
    </form>
  );
};

export default ForgetPasswordForm;
