import React, { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import Button from "../Button";
import Logo from "../UI/Logo";
import signInSchema from "./../../models/SignInSchema";
import { loginUser } from "../../apis/userApi";
import {
  Account,
  CorrectSign,
  HidePasswordIcon,
  ShowPasswordIcon,
} from "../../utils/Icons";
import Input from "../UI/Input";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { login, updateUserState } from "../../store/slices/authSlice";
import Toastify from "../UI/Toastify";
import { userContext } from "../../utils/ContextApis";
import { translations } from "../../utils/localization";

const LoginForm = ({ closeModal, handleIndex }) => {
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
    setError,
  } = useForm({
    resolver: yupResolver(signInSchema),
    mode: "onChange",
  });

  const onSubmit = async (data) => {
    try {
      const response = await loginUser(data);
      console.log(response);
      if (response.status === 200) {
        const { token, user } = response.data;
        dispatch(login({ token, user }));
        dispatch(updateUserState(true));
        Toastify("success", response.data.message);
        reset();
        navigate("/");
        closeModal();
      }
    } catch (error) {
      console.log("🚀 ~ onSubmit ~ error:", error);

      Toastify("error", error.response.data.message);
    }
  };

  const handleCloseModal = () => {
    closeModal();
    reset();
  };

  const togglePasswordVisibility = (e) => {
    e.preventDefault(); // Prevent form submission
    e.stopPropagation(); // Stop event bubbling
    setShowPassword(!showPassword);
  };

  return (
    <>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="relative w-[80vw] sm:w-[60vw] h-fit my-3 max-h-screen overflow-y-auto overflow-x-hidden"
      >
        {/* close icon */}
        <div
          onClick={handleCloseModal}
          className="absolute right-5 top-2 cursor-pointer w-8 h-8 flex items-center justify-center text-[30px] hover:bg-secondary hover:text-white text-primary rounded-full p-1 bg-white"
        >
          X
        </div>
        {/* logo */}
        <div className="flex flex-col gap-y-8 items-center justify-center">
          <div className="lg:mx-36 md:mx-0 mx-0">
            <Logo />
          </div>
          <p className="font-normal text-[34px] text-primary">تسجيل دخول</p>

          <div className="w-[80%] flex flex-col gap-5">
            {/* email */}
            <div className="relative flex flex-col gap-1">
              <div className="flex justify-between items-center gap-2">
                <input
                  id="email"
                  name="email"
                  {...register("email", { required: true })}
                  className={`w-full pr-4 placeholder-[#707070] ${
                    errors.email?.message
                      ? "border-red-500 focus:border-red-500"
                      : "border-primary focus:border-primary"
                  } rounded-3xl border-2 text-right px-2 py-2 p-auto`}
                  placeholder={translations.email}
                />
                <div className="w-6 h-6">
                  {!errors.email && watch("email") && (
                    <span className="text-green-500 w-6">{CorrectSign}</span>
                  )}
                </div>
              </div>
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

            {/* password */}
            <div className="relative flex flex-col gap-1">
              <div className="flex justify-between items-center gap-2">
                <input
                  id="password"
                  {...register("password", { required: true })}
                  type={showPassword ? "text" : "password"}
                  placeholder={translations.password}
                  className={`w-full pr-4 placeholder-[#707070] ${
                    errors.password
                      ? "border-red-500 focus:border-red-500"
                      : "border-primary focus:border-primary"
                  } rounded-3xl border-2 text-right px-2 py-2 p-auto`}
                />
                <div className="w-6 h-6">
                  {!errors.password && watch("password") && (
                    <span className="text-green-500 w-6">{CorrectSign}</span>
                  )}
                </div>
              </div>
              <button
                type="button" // Important: set to button to prevent form submission
                className={`absolute left-10 top-2 cursor-pointer text-gray-500 hover:scale-105 transition-all duration-300 ease-in-out ${
                  !watch("password") ? "text-gray-300" : ""
                }`}
                onClick={togglePasswordVisibility}
                disabled={!watch("password")}
              >
                {!showPassword ? ShowPasswordIcon : HidePasswordIcon}
              </button>
              <div
                className={`transition-all duration-300 ease-in-out ${
                  errors.password?.message
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 -translate-y-2"
                }`}
              >
                {errors.password?.message && (
                  <p className="text-red-500 mx-auto lg:text-base sm:text-sm text-[10px]">
                    {errors.password?.message}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-center items-center gap-2 my-4 w-[290px] lg:w-[420px] mx-auto">
          <Button
            type="submit"
            className="font-bold text-[18px] bg-primary text-white rounded-3xl py-2 px-10 hover:translate-x-2 transition-all"
          >
            {translations.signIn}{" "}
          </Button>
          <div>
            <span className="font-normal text-[16px] mx-1">
              {translations.doNotHaveAccount}{" "}
            </span>
            <Button
              type="button"
              onClick={() => handleIndex(3)}
              className="text-primary underline-offset-8 underline font-normal text-[16px]"
            >
              {translations.createAccount}{" "}
            </Button>
          </div>
          <Button
            type="button"
            onClick={() => handleIndex(4)}
            className="text-secondary font-normal text-[16px]"
          >
            {translations.doYouForgetPassword}{" "}
          </Button>
        </div>
      </form>
    </>
  );
};

export default LoginForm;
