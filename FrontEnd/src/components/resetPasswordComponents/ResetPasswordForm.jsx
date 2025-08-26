import React, { useEffect, useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import resetPasswordSchema from "../../models/ResetPasswordSchema";
import forgetPasswordSchema from "../../models/ForgetPasswordSchema";
import Button from "../Button";
import { HidePasswordIcon, ShowPasswordIcon } from "../../utils/Icons";
import Loading from "../UI/Loading";
import Toastify from "../UI/Toastify";
import {
  checkExpiryOfLinkSent,
  resetUPassword,
  userForgetPassword,
} from "../../apis/userApi";
import { translations } from "../../utils/localization";

const ResetPasswordForm = ({ handleIndex }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [axiosError, setAxiosError] = useState("");
  const [tokenExpireOrUsedBefore, setTokenExpireOrUsedBefore] = useState(null);

  // States for resend email functionality
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showResendButton, setShowResendButton] = useState(true);
  const [timer, setTimer] = useState(60);
  const [showCounter, setShowCounter] = useState(false);
  const intervalRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const token = queryParams.get("token");

  const {
    register: resetRegister,
    handleSubmit: handleResetSubmit,
    formState: { errors: resetErrors },
  } = useForm({
    resolver: yupResolver(resetPasswordSchema),
    mode: "onChange",
  });

  const {
    register: forgetRegister,
    handleSubmit: handleForgetSubmit,
    formState: { errors: forgetErrors },
  } = useForm({
    resolver: yupResolver(forgetPasswordSchema),
    mode: "onChange",
  });

  useEffect(() => {
    const checkExpiry = async () => {
      try {
        // const result = await axios.post(
        //   "http://localhost:8000/users/check-expiry",
        //   { token }
        // );
        const result = await checkExpiryOfLinkSent({ token });
        console.log("🚀 ~ checkExpiry ~ result:", result);
      } catch (error) {
        console.log(error);
        setTokenExpireOrUsedBefore(error.response.data.message);
      }
    };

    checkExpiry();
  }, [token]);

  // Cleanup interval on component unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  const startCountdown = () => {
    setTimer(60);
    setShowCounter(true);
    setShowResendButton(false);

    // Clear any existing interval
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    intervalRef.current = setInterval(() => {
      setTimer((prevTimer) => {
        if (prevTimer <= 1) {
          clearInterval(intervalRef.current);
          setShowCounter(false);
          setShowResendButton(true);
          return 0;
        }
        return prevTimer - 1;
      });
    }, 1000);
  };

  const onSubmit = async (data) => {
    const allData = { token, ...data };

    try {
      const response = await resetUPassword(allData);
      if (response.status === 200) {
        Toastify("success", response.data.message);
        navigate("/");
        // Navigate to login form (index 2) instead of signup (index 3)
        if (handleIndex) {
          handleIndex(2);
        }
      }
    } catch (error) {
      console.log(error.response.data.message);
      setAxiosError(error.response.data.message);
    }
  };

  const handleSendResetEmailAgain = async (data) => {
    // Prevent execution if already submitting or counter is active
    if (isSubmitting || showCounter) {
      return;
    }

    try {
      setIsSubmitting(true);
      console.log("Sending reset email to:", data.email);

      // Call the API with the correct data structure
      const response = await userForgetPassword(data);

      if (response.status === 200) {
        Toastify("success", response.data.message);
        startCountdown();
      }
    } catch (error) {
      console.error("Error resending reset email:", error);
      Toastify("error", "حدث خطأ أثناء إرسال البريد");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center w-full h-[60vh] ">
      {tokenExpireOrUsedBefore ? (
        <form
          onSubmit={handleForgetSubmit(handleSendResetEmailAgain)}
          className="flex flex-col gap-4 items-center "
        >
          <p className="text-red-500 m-auto text-xl lg:text-2xl font-semibold flex justify-center items-center">
            <span>{tokenExpireOrUsedBefore}</span>
            <span>☹️</span>
          </p>

          <div className="w-full">
            <input
              id="email"
              name="email"
              {...forgetRegister("email", { required: "هذا الحقل يجب إدخاله" })}
              className={`w-full pr-4 placeholder-[#707070] ${
                forgetErrors.email
                  ? "border-red-500 focus:border-red-500"
                  : "border-primary focus:border-primary"
              } rounded-3xl border-2 text-right px-2 py-2 p-auto`}
              placeholder={translations.email}
              disabled={isSubmitting || showCounter}
            />

            <div
              className={`transition-all duration-300 ease-in-out w-full text-right mt-1 ${
                forgetErrors.email
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 -translate-y-2"
              }`}
            >
              {forgetErrors.email && (
                <p className="text-red-500 mx-auto lg:text-base sm:text-sm text-[10px]">
                  {forgetErrors.email.message}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col items-center gap-2 w-full">
            <Button
              type="submit"
              disabled={isSubmitting || showCounter}
              className={`font-bold text-[15px] lg:text-[18px] rounded-3xl py-2 px-6 w-full max-w-fit mx-auto transition-all ${
                isSubmitting || showCounter
                  ? "bg-gray-500 cursor-not-allowed pointer-events-none"
                  : "bg-primary hover:bg-primary-dark cursor-pointer"
              } text-white`}
            >
              {isSubmitting ? translations.sending : translations.reSendAgain}
            </Button>

            {showCounter && (
              <div className="text-primary font-medium text-center">
                {translations.sendingAvailableIn} {timer} {translations.second}
              </div>
            )}

            {!showResendButton && !showCounter && !isSubmitting && (
              <div className="text-green-600 font-medium text-center">
                {translations.resetMailSent}{" "}
              </div>
            )}
          </div>
        </form>
      ) : (
        <form onSubmit={handleResetSubmit(onSubmit)} className="mx-auto mt-16">
          <p className="font-normal text-[34px] text-primary text-center mb-6">
            {translations.resetPassword}{" "}
          </p>
          <div className="flex flex-col gap-4">
            {/* Password */}
            <div className="relative flex flex-col gap-1 w-[290px] lg:w-[420px]">
              <input
                id="newPassword"
                {...resetRegister("newPassword", {
                  required: translations.passwordIsRequired,
                })}
                type={showPassword ? "text" : "password"}
                placeholder={translations.password}
                className={`w-full pr-4 placeholder-[#707070] ${
                  resetErrors.newPassword
                    ? "border-red-500 focus:border-red-500"
                    : "border-primary focus:border-primary"
                } rounded-3xl border-2 text-right px-2 py-2 p-auto`}
              />
              <div
                className="absolute left-3 top-2 cursor-pointer text-gray-500 hover:scale-105 transition-all duration-300 ease-in-out"
                onClick={() => setShowPassword(!showPassword)}
              >
                {!showPassword ? ShowPasswordIcon : HidePasswordIcon}
              </div>
              {resetErrors.newPassword && (
                <p className="text-red-500 mx-auto lg:text-base sm:text-sm text-[10px]">
                  {resetErrors.newPassword.message}
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <div className="relative flex flex-col gap-1 w-[290px] lg:w-[420px]">
              <input
                id="confirmPassword"
                {...resetRegister("confirmPassword", {
                  required: translations.confirmPasswordRequired,
                })}
                type={showConfirmPassword ? "text" : "password"}
                placeholder={translations.confirmPassword}
                className={`w-full pr-4 placeholder-[#707070] ${
                  resetErrors.confirmPassword
                    ? "border-red-500 focus:border-red-500"
                    : "border-primary focus:border-primary"
                } rounded-3xl border-2 text-right px-2 py-2 p-auto`}
              />
              <div
                className="absolute left-3 top-2 cursor-pointer text-gray-500 hover:scale-105 transition-all duration-300 ease-in-out"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {!showConfirmPassword ? ShowPasswordIcon : HidePasswordIcon}
              </div>
              {resetErrors.confirmPassword && (
                <p className="text-red-500 mx-auto lg:text-base sm:text-sm text-[10px]">
                  {resetErrors.confirmPassword.message}
                </p>
              )}
            </div>

            {axiosError && (
              <div>
                <p className="text-red-500 mx-auto lg:text-base sm:text-sm text-[10px] w-[290px] lg:w-[420px]">
                  {axiosError}
                </p>
              </div>
            )}

            <Button
              type="submit"
              className="font-bold text-[18px] rounded-3xl py-2 px-10 bg-primary text-white w-fit mx-auto hover:bg-primary-dark transition-all"
            >
              {translations.save}{" "}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
};

export default ResetPasswordForm;
