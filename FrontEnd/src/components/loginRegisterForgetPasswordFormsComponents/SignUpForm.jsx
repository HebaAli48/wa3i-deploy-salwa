import React, { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import Button from "../Button";
import Logo from "../UI/Logo";
import {
  Account,
  CorrectSign,
  HidePasswordIcon,
  Remove,
  ShowPasswordIcon,
} from "../../utils/Icons";
import signUpSchema from "../../models/SignUpSchema";
import ProfilePic from "./ProfilePic";
import Dropdown from "react-dropdown";
import "react-dropdown/style.css";
import { DatePicker } from "antd";
// import "antd/dist/antd.css";
import dayjs from "dayjs";
import { getAllGovernorates } from "../../apis/governorateApi";
import { setLoading } from "../../store/slices/loadingSlice";
import Loading from "../UI/Loading";
import { getAllTargetGroups } from "../../apis/targetGroupApi";
import { targetTypeToArabic, translations } from "../../utils/localization";
import { registerNewUser } from "../../apis/userApi";
import Toastify from "../UI/Toastify";
import { useDispatch, useSelector } from "react-redux";

const SignUpForm = ({ closeModal, handleIndex }) => {
  const [choosenInterests, setChoosenInterests] = useState([]);
  const [gender, setGender] = useState("");
  const [gov, setGov] = useState("");
  const [interests, setInterests] = useState([]);
  const [birthDate, setBirthDate] = useState(null);
  const [govs, setGovs] = useState([]);
  const isLoading = useSelector((state) => state.loading.isLoading);
  const dispatch = useDispatch();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const dateFormat = "YYYY-MM-DD";

  const {
    register,
    handleSubmit,
    setValue,
    control,
    reset,
    trigger,
    watch,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(signUpSchema),
    mode: "onChange",
  });

  useEffect(() => {
    const fetchGovs = async () => {
      dispatch(setLoading(true));
      try {
        const response = await getAllGovernorates();
        setGovs(response.data.governorates);
      } catch (err) {
        console.error("Error fetching events:", err);
      } finally {
        dispatch(setLoading(false));
      }
    };
    const fetchInterests = async () => {
      dispatch(setLoading(true));
      try {
        const response = await getAllTargetGroups();
        setInterests(response.data.targetGroups);
        // console.log(
        //   "🚀 ~ fetchInterests ~ response.data.targetGroups:",
        //   response.data.targetGroups
        // );
      } catch (err) {
        console.error("Error fetching events:", err);
      } finally {
        dispatch(setLoading(false));
      }
    };

    fetchGovs();
    fetchInterests();
  }, [dispatch]);
  const choicesGender = ["ذكر", "أنثى"];

  const handleCheckboxChange = (e, label) => {
    const isChecked = e.target.checked;
    const updatedChoosenInterests = isChecked
      ? [...choosenInterests, label]
      : choosenInterests.filter((item) => item !== label);

    // Update choosenInterests state
    setChoosenInterests(updatedChoosenInterests);

    // Set form value for interests
    setValue("userInterests", updatedChoosenInterests, {
      shouldValidate: true,
    });

    // Trigger form validation for interests
    trigger("userInterests");

    // console.log("Updated interests:", updatedChoosenInterests); // Log updated interests
  };
  const handleGovDropDownChange = (option) => {
    setGov(option.value);
    setValue("governorate", option.value, { shouldValidate: true });
    trigger("governorate");
  };
  const handleGenderChange = (e) => {
    setGender(e.target.value);
    setValue("gender", e.target.value, { shouldValidate: true });
    trigger("gender");
  };

  const onSubmit = async (data) => {
    try {
      const formData = Object.fromEntries(
        Object.entries({
          ...data,
        }).filter(([_, value]) => value !== undefined && value !== "")
      );

      // console.log("🚀 ~ onSubmit ~ formData:", formData);

      const response = await registerNewUser(formData);

      if (response?.status === 201) {
        Toastify("success", `${response.data.message} `);
        reset();
        // Pass the user ID to handleIndex
        handleIndex(1, response.data.user.id, response.data.token); // Assuming the response contains the user ID
      }
    } catch (error) {
      console.error("❌ Submission Error:", error);
    }
  };

  const handleCloseModal = () => {
    closeModal();
    reset();
  };

  const handleDateChange = (date) => {
    setBirthDate(date);
    setValue("birthdate", date, { shouldValidate: true });
    trigger("birthdate");
  };
  const handleClearDate = () => {
    setBirthDate(null);
    setValue("birthdate", null, { shouldValidate: true });
    trigger("birthdate");
  };

  return (
    <div className="py-5 h-[85vh] ">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="relative w-[75vw] sm:w-[60vw]  h-[75vh] my-3 max-h-screen overflow-y-auto overflow-x-hidden"
      >
        <div
          onClick={handleCloseModal}
          className="absolute right-5 top-2 cursor-pointer w-8 h-8 flex items-center justify-center text-[30px] hover:bg-secondary hover:text-white text-primary rounded-full p-1 bg-white"
        >
          {" "}
          X{" "}
        </div>
        <div className="flex flex-col gap-y-4 items-center justify-center h-fit">
          <div className="lg:mx-36 md:mx-0 mx-0">
            <Logo />
          </div>
          <p className="font-normal text-[34px] text-primary">انشاء حساب</p>
          {/* name */}
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center justify-center gap-x-3 gap-y-3 w-[290px] lg:w-[420px]">
            {/* firstName */}
            <div className="relative flex flex-col gap-1 w-[290px] lg:w-[200px] order-1">
              <input
                id="firstName"
                {...register("firstName", { required: true })}
                className={`focus:scale-105 caret-primary w-full pr-4 placeholder-[#707070] ${
                  errors.firstName?.message
                    ? "border-red-500 focus:border-red-500"
                    : "border-primary focus:border-primary"
                } rounded-3xl border-2 text-right px-2 py-2 p-auto`}
                placeholder={translations.firstName + " *"}
              />
              {!errors.firstName && watch("firstName") && (
                <span className="absolute left-4 top-2 text-green-500 w-6">
                  {CorrectSign}
                </span>
              )}
            </div>

            {/* error of firstName */}
            <div className="flex flex-col gap-1 w-full sm:order-2 lg:order-3">
              <div
                className={`transition-all duration-300 ease-in-out ${
                  errors.firstName
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 -translate-y-2"
                }`}
              >
                {errors.firstName && (
                  <p className="text-red-500 mx-auto text-sm text-[10px]">
                    {errors.firstName.message}
                  </p>
                )}
              </div>
            </div>

            {/* lastName */}
            <div className="relative flex flex-col gap-1 w-[290px] lg:w-[200px] order-3 lg:order-2">
              <input
                id="lastName"
                {...register("lastName", { required: true })}
                className={`focus:scale-105 caret-primary w-full pr-4 placeholder-[#707070] ${
                  errors.lastName?.message
                    ? "border-red-500 focus:border-red-500"
                    : "border-primary focus:border-primary"
                } rounded-3xl border-2 text-right px-2 py-2 p-auto`}
                placeholder={translations.lastName + " *"}
              />
              {!errors.lastName && watch("lastName") && (
                <span className="absolute left-4 top-2 text-green-500 w-6">
                  {CorrectSign}
                </span>
              )}
            </div>

            {/* error of lastname */}
            <div className="flex flex-col gap-1 w-full order-last">
              <div
                className={`transition-all duration-300 ease-in-out ${
                  errors.lastName
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 -translate-y-2"
                }`}
              >
                {errors.lastName && (
                  <p className="text-red-500 mx-auto lg:text-base sm:text-sm text-[10px]">
                    {errors.lastName.message}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* email */}
          <div className="relative flex flex-col gap-1 w-[290px] lg:w-[420px]">
            <input
              id="email"
              {...register("email", { required: true })}
              className={`focus:scale-105 caret-primary w-full pr-4 placeholder-[#707070] ${
                errors.email?.message
                  ? "border-red-500 focus:border-red-500"
                  : "border-primary focus:border-primary"
              } rounded-3xl border-2 text-right px-2 py-2 p-auto`}
              placeholder={translations.email + " *"}
            />
            {!errors.email && watch("email") && (
              <span className="absolute left-4 top-2 text-green-500 w-6">
                {CorrectSign}
              </span>
            )}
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
          {/* nationalId */}
          <div className="relative flex flex-col gap-1 w-[290px] lg:w-[420px]">
            <input
              id="nationalId"
              maxLength={14}
              {...register("nationalId", { required: true })}
              className={`focus:scale-105 caret-primary w-full pr-4 placeholder-[#707070] ${
                errors.nationalId?.message
                  ? "border-red-500 focus:border-red-500"
                  : "border-primary focus:border-primary"
              } rounded-3xl border-2 text-right px-2 py-2 p-auto`}
              placeholder={translations.nationalId}
            />
            {!errors.nationalId && watch("nationalId") && (
              <span className="absolute left-4 top-2 text-green-500 w-6">
                {CorrectSign}
              </span>
            )}
            <div
              className={`transition-all duration-300 ease-in-out ${
                errors.nationalId?.message
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 -translate-y-2"
              }`}
            >
              {errors.nationalId?.message && (
                <p className="text-red-500 mx-auto lg:text-base sm:text-sm text-[10px]">
                  {errors.nationalId?.message}
                </p>
              )}
            </div>
          </div>
          {/* birthOfDate */}
          <div className="z-50 flex flex-col gap-1 w-[290px] lg:w-[420px] relative">
            <DatePicker
              id="birthdate"
              className={`relative z-50 focus:scale-105 caret-primary w-full pr-4 placeholder-[#707070] ${
                errors.birthdate?.message
                  ? "border-red-500 focus:border-red-500"
                  : "border-primary focus:border-primary"
              } rounded-3xl border-2 text-right px-2 py-2 p-auto pl-8`}
              placeholder={translations.birthOfDate + " *"}
              value={birthDate ? dayjs(birthDate) : null}
              onChange={handleDateChange}
              disabledDate={(current) => {
                return (
                  current &&
                  (current > dayjs() || current < dayjs("1950-01-01"))
                );
              }}
              format="YYYY-MM-DD"
              showMonthDropdown
              showYearDropdown
              dropdownMode="select"
            />
            <div
              className={`transition-all duration-300 ease-in-out ${
                errors.birthdate?.message
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 -translate-y-2"
              }`}
            >
              {errors.birthdate?.message && (
                <p className="text-red-500 mx-auto lg:text-base sm:text-sm text-[10px]">
                  {errors.birthdate?.message}
                </p>
              )}
            </div>
          </div>

          {/* governorat */}
          <div className="flex flex-col gap-1 w-[290px] lg:w-[420px]">
            <Dropdown
              controlClassName={`relative z-40 pr-7 flex items-center justify-between border-primary rounded-3xl border-2 text-right px-2 py-2 p-auto ${
                errors.governorate?.message && !gov
                  ? "border-red-500 focus:border-red-500"
                  : "border-primary focus:border-primary"
              }`}
              placeholderClassName={gov ? "text-black" : "text-[#707070]"}
              options={govs.sort().map((gov) => ({
                value: gov._id,
                label: gov.name,
              }))}
              onChange={handleGovDropDownChange}
              value={gov}
              placeholder={translations.selectGov + " *"}
              arrowClosed={
                <span className="text-[#707070] ml-2">&#x25BC;</span>
              }
              arrowOpen={<span className="text-primary ml-2">&#x25B2;</span>}
              menuClassName="absolute z-10 top-9 rounded-b-3xl pt-3 w-[97%] mx-1 border-2 text-right px-2 py-1 shadow-xl overflow-y-auto"
            />
            <input
              type="hidden"
              {...register("governorate")}
              value={gov}
              name="governorate"
              id="governorate"
            />
            <div
              className={`transition-all duration-300 ease-in-out ${
                errors.governorate?.message && !gov
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 -translate-y-2"
              }`}
            >
              {errors.governorate?.message && !gov && (
                <p className="text-red-500 mx-auto lg:text-base sm:text-sm text-[10px]">
                  {errors.governorate?.message}
                </p>
              )}
            </div>
          </div>

          {/* phone */}
          <div className="relative flex flex-col gap-1 w-[290px] lg:w-[420px]">
            <input
              id="mobile"
              maxLength={11}
              type="text"
              {...register("mobile", { required: true })}
              className={`focus:scale-105 caret-primary w-full pr-4 placeholder-[#707070] ${
                errors.mobile?.message
                  ? "border-red-500 focus:border-red-500"
                  : "border-primary focus:border-primary"
              } rounded-3xl border-2 text-right px-2 py-2 p-auto`}
              placeholder={translations.phoneNumber + " *"}
            />
            {!errors.mobile && watch("mobile") && (
              <span className="absolute left-4 top-2 text-green-500 w-6">
                {CorrectSign}
              </span>
            )}
            <div
              className={`transition-all duration-300 ease-in-out ${
                errors.mobile?.message
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 -translate-y-2"
              }`}
            >
              {errors.mobile?.message && (
                <p className="text-red-500 mx-auto lg:text-base sm:text-sm text-[10px]">
                  {errors.mobile?.message}
                </p>
              )}
            </div>
          </div>

          {/* Password */}
          <div className="relative flex flex-col gap-1 w-[290px] lg:w-[420px]">
            <input
              id="password"
              {...register("password", { required: true })}
              type={showPassword ? "text" : "password"}
              placeholder={translations.password}
              className={`focus:scale-105 caret-primary w-full pr-4 placeholder-[#707070] ${
                errors.password
                  ? "border-red-500 focus:border-red-500"
                  : "border-primary focus:border-primary"
              } rounded-3xl border-2 text-right px-2 py-2 p-auto`}
            />
            {!errors.password && watch("password") && (
              <span className="absolute left-4 top-2 text-green-500 w-6">
                {CorrectSign}
              </span>
            )}
            {watch("password") && (
              <div
                className={`absolute ${
                  !errors.password ? "left-10" : "left-3"
                } top-2 cursor-pointer text-gray-500 hover:scale-105 transition-all duration-300 ease-in-out`}
                onClick={() => setShowPassword(!showPassword)}
              >
                {!showPassword ? ShowPasswordIcon : HidePasswordIcon}
              </div>
            )}
            <div
              className={`transition-all duration-300 ease-in-out ${
                errors.password?.message
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 -translate-y-2"
              }`}
            >
              {errors.password?.message && (
                <p className="text-red-500 mx-auto lg:text-base sm:text-sm text-[10px]">
                  {errors.password.message}
                </p>
              )}
            </div>
            {!watch("password") && (
              <p className="flex items-center justify-center gap-3 mt-2 font-sans text-sm antialiased font-normal leading-normal text-gray-700">
                <svg
                  xmlns="http:www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-10 h-10-mt-px"
                >
                  <path
                    fillRule="evenodd"
                    d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm8.706-1.442c1.146-.573 2.437.463 2.126 1.706l-.709 2.836.042-.02a.75.75 0 01.67 1.34l-.04.022c-1.147.573-2.438-.463-2.127-1.706l.71-2.836-.042.02a.75.75 0 11-.671-1.34l.041-.022zM12 9a.75.75 0 100-1.5.75.75 0 000 1.5z"
                    clipRule="evenodd"
                  ></path>
                </svg>
                <span>
                  أستخدم كلمة مرور قويه تحتوي علي الأقل 8 أحرف بها علي الأقل حرف
                  كبير - حرف صغير -رقم -رمز خاص مثل !@#$%^&*()
                </span>
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div className="relative flex flex-col gap-1 w-[290px] lg:w-[420px]">
            <input
              id="confirmPassword"
              {...register("confirmPassword", { required: true })}
              type={showConfirmPassword ? "text" : "password"}
              placeholder={translations.confirmPassword}
              className={`focus:scale-105 caret-primary w-full pr-4 placeholder-[#707070] ${
                errors.confirmPassword
                  ? "border-red-500 focus:border-red-500"
                  : "border-primary focus:border-primary"
              } rounded-3xl border-2 text-right px-2 py-2 p-auto`}
            />
            {!errors.confirmPassword && watch("confirmPassword") && (
              <span className="absolute left-4 top-2 text-green-500 w-6">
                {CorrectSign}
              </span>
            )}
            {watch("confirmPassword") && (
              <div
                className={`absolute ${
                  !errors.confirmPassword ? "left-10" : "left-3"
                } top-2 cursor-pointer text-gray-500 hover:scale-105 transition-all duration-300 ease-in-out`}
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {!showConfirmPassword ? ShowPasswordIcon : HidePasswordIcon}
              </div>
            )}
            <div
              className={`transition-all duration-300 ease-in-out ${
                errors.confirmPassword?.message
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 -translate-y-2"
              }`}
            >
              {errors.confirmPassword?.message && (
                <p className="text-red-500 mx-auto lg:text-base sm:text-sm text-[10px]">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>
          </div>

          {/* gender */}
          <div className="flex flex-col gap-3 justify-start items-start w-[290px] lg:w-[420px]">
            <span className="font-semibold text-[15px] lg:text-[20px] text-primary">
              {translations.gender} {"*"}{" "}
            </span>
            <div className="flex flex-col">
              <div className="relative flex justify-between gap-10 items-center mx-auto">
                {choicesGender.map((choice, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <label
                      className="font-medium text-[15px] lg:text-[20px] text-primary"
                      htmlFor={`gender-${index}`}
                    >
                      {choice}
                    </label>
                    <input
                      type="radio"
                      id={`gender-${index}`}
                      value={choice}
                      {...register("gender", { required: "هذا الحقل مطلوب" })}
                      className="rounded-full h-5 w-5 appearance-none border-2 border-neutral-300 outline-none checked:border-primary checked:bg-primary hover:cursor-pointer focus:ring-0 focus:ring-offset-0"
                      onChange={handleGenderChange}
                    />
                  </div>
                ))}
              </div>
              <div
                className={`transition-all duration-300 ease-in-out ${
                  errors.gender
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 -translate-y-2"
                }`}
              >
                {errors.gender && !gender && (
                  <p className="text-red-500 mx-auto lg:text-base sm:text-sm text-[10px]">
                    {errors.gender.message}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* interested */}
          <div className="flex flex-col gap-3 justify-start items-start w-[290px] lg:w-[420px]">
            <span className="font-semibold text-[15px] lg:text-[20px] text-primary">
              {translations.contentInterests}{" "}
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 items-center gap-x-14 gap-y-2">
              {interests.map((targetGroup) => (
                <div
                  key={targetGroup._id}
                  className="relative flex items-center justify-between w-24 lg:w-28"
                >
                  <label
                    className="font-medium text-[15px] lg:text-[20px] text-primary"
                    htmlFor={`interest-${targetGroup._id}`}
                  >
                    {targetTypeToArabic[targetGroup.type] || targetGroup.type}
                  </label>
                  <Controller
                    name="interests"
                    control={control}
                    render={({ field }) => (
                      <input
                        type="checkbox"
                        id={`interest-${targetGroup._id}`}
                        checked={choosenInterests.includes(targetGroup._id)}
                        onChange={(e) => {
                          handleCheckboxChange(e, targetGroup._id);
                          field.onChange(e);
                        }}
                        className="rounded-md h-5 w-5 appearance-none border-2 border-neutral-300 outline-none checked:border-primary checked:bg-primary hover:cursor-pointer focus:ring-0 focus:ring-offset-0"
                      />
                    )}
                  />
                </div>
              ))}
            </div>
            <div
              className={`transition-all duration-300 ease-in-out ${
                errors.interests?.message
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 -translate-y-2"
              }`}
            >
              {errors.interests?.message && (
                <p className="text-red-500 mx-auto lg:text-base sm:text-sm text-[10px]">
                  {translations.selectOneAtLeast}{" "}
                </p>
              )}
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-center items-center gap-2 my-4 w-[290px] lg:w-[420px] mx-auto">
          <Button
            type="submit"
            className={`font-bold text-[18px] rounded-3xl py-2 px-10 bg-primary text-white`}
          >
            {translations.createAccount}{" "}
          </Button>
          <div>
            <span className="font-normal text-[16px] mx-1">
              {translations.doNotHaveAccount}{" "}
            </span>
            <Button
              type="button"
              onClick={() => handleIndex(2)}
              className="text-primary underline-offset-[6px] underline font-normal text-[16px] hover:scale-105 transition-all"
            >
              {translations.signIn}{" "}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default SignUpForm;
// import React, { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";

// import { useForm, Controller } from "react-hook-form";
// import { yupResolver } from "@hookform/resolvers/yup";
// import Button from "../Button";
// import Logo from "../UI/Logo";
// import {
//   CorrectSign,
//   HidePasswordIcon,
//   ShowPasswordIcon,
// } from "../../utils/Icons";
// import signUpSchema from "../../models/SignUpSchema";
// import ProfilePic from "./ProfilePic";
// import Dropdown from "react-dropdown";
// import "react-dropdown/style.css";
// import { DatePicker } from "antd";
// import dayjs from "dayjs";
// import { getAllGovernorates } from "../../apis/governorateApi";
// import { setLoading } from "../../store/slices/loadingSlice";
// import Loading from "../UI/Loading";
// import { getAllTargetGroups } from "../../apis/targetGroupApi";
// import { targetTypeToArabic } from "../../utils/localization";
// import { registerNewUser } from "../../apis/userApi";
// import Toastify from "../UI/Toastify";

// const SignUpForm = ({ closeModal, handleIndex }) => {
//   const [choosenInterests, setChoosenInterests] = useState([]);
//   const [gender, setGender] = useState("");
//   const [gov, setGov] = useState("");
//   const [birthDate, setBirthDate] = useState(null);
//   // const [profile, setProfile] = useState(null);
//   const [profile, setProfile] = useState(
//     "https://i.pinimg.com/736x/68/69/7e/68697ed39e4b7df530c3a61c1853b81a.jpg"
//   );
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//   const [govs, setGovs] = useState([]);
//   const [interests, setInterests] = useState([]);
//   const isLoading = useSelector((state) => state.loading.isLoading);
//   const dispatch = useDispatch();

//   const {
//     register,
//     handleSubmit,
//     setValue,
//     control,
//     reset,
//     trigger,
//     watch,
//     formState: { errors },
//   } = useForm({
//     resolver: yupResolver(signUpSchema),
//     mode: "onChange",
//   });
//   useEffect(() => {
//     const fetchGovs = async () => {
//       dispatch(setLoading(true));
//       try {
//         const response = await getAllGovernorates();
//         setGovs(response.data.governorates);
//       } catch (err) {
//         console.error("Error fetching events:", err);
//       } finally {
//         dispatch(setLoading(false));
//       }
//     };
//     const fetchInterests = async () => {
//       dispatch(setLoading(true));
//       try {
//         const response = await getAllTargetGroups();
//         setInterests(response.data.targetGroups);
//         // console.log(
//         //   "🚀 ~ fetchInterests ~ response.data.targetGroups:",
//         //   response.data.targetGroups
//         // );
//       } catch (err) {
//         console.error("Error fetching events:", err);
//       } finally {
//         dispatch(setLoading(false));
//       }
//     };

//     fetchGovs();
//     fetchInterests();
//   }, [dispatch]);

//   const choicesGender = ["ذكر", "أنثى"];

//   const handleCheckboxChange = (e, id) => {
//     const isChecked = e.target.checked;
//     const updatedChoosenInterests = isChecked
//       ? [...choosenInterests, id]
//       : choosenInterests.filter((item) => item !== id);
//     // console.log(
//     //   "🚀 ~ handleCheckboxChange ~ updatedChoosenInterests:",
//     //   updatedChoosenInterests
//     // );
//     // console.log("🚀 ~ handleCheckboxChange ~ e, id:", id);

//     setChoosenInterests(updatedChoosenInterests);
//     setValue("userInterests", updatedChoosenInterests, {
//       shouldValidate: true,
//     });
//     trigger("userInterests");
//   };

//   const handleGovDropDownChange = (option) => {
//     setGov(option.value);
//     setValue("governorate", option.value, { shouldValidate: true });
//     trigger("governorate");
//   };

//   const handleGenderChange = (e) => {
//     setGender(e.target.value);
//     setValue("gender", e.target.value, { shouldValidate: true });
//     trigger("gender");
//   };

//   const onSubmit = async (data) => {
//     try {
//       // Prepare formData with non-empty fields
//       const formData = Object.fromEntries(
//         Object.entries({
//           ...data,
//           file: profile,
//         }).filter(([_, value]) => value !== undefined && value !== "")
//       );

//       console.log("🚀 ~ onSubmit ~ formData:", formData);

//       const response = await registerNewUser(formData);
//       console.log("🚀 ~ onSubmit ~ response:", response);

//       if (response?.status === 201) {
//         Toastify("success", "✅ تم إنشاء الحساب بنجاح!");
//         reset();
//         handleIndex(2);
//       }
//     } catch (error) {
//       console.error("❌ Submission Error:", error);
//       Toastify("error", "❌ حدث خطأ أثناء الإرسال.");
//     }
//   };

//   const handleCloseModal = () => {
//     closeModal();
//     reset();
//     setProfile(null);
//   };

//   const handleDateChange = (date) => {
//     setBirthDate(date);
//     setValue("birthdate", date, { shouldValidate: true });
//     trigger("birthdate");
//   };

//   return (
//     <div className="py-5 h-[85vh]">
//       <form
//         onSubmit={handleSubmit(onSubmit)}
//         className="relative w-[75vw] sm:w-[60vw]  h-[75vh] my-3 max-h-screen overflow-y-auto overflow-x-hidden"
//       >
//         <div
//           onClick={handleCloseModal}
//           className="absolute right-5 top-2 cursor-pointer w-8 h-8 flex items-center justify-center text-[30px] hover:bg-secondary hover:text-white text-primary rounded-full p-1 bg-white"
//         >
//           X
//         </div>
//         <div className="flex flex-col gap-y-4 items-center justify-center h-fit">
//           <div className="lg:mx-36 md:mx-0 mx-0">
//             <Logo />
//           </div>
//           <ProfilePic profileFile={profile} setProfile={setProfile} />
//           <p className="font-normal text-[34px] text-primary">انشاء حساب</p>
//           {/* name */}
//           <div className="grid grid-cols-1 lg:grid-cols-2 items-center justify-center gap-x-3 gap-y-3 w-[290px] lg:w-[420px]">
//             {/* firstName */}
//             <div className="relative flex flex-col gap-1 w-[290px] lg:w-[200px] order-1">
//               <input
//                 id="firstName"
//                 {...register("firstName", { required: true })}
//                 className={`focus:scale-105 caret-primary w-full pr-4 placeholder-[#707070] ${
//                   errors.firstName?.message
//                     ? "border-red-500 focus:border-red-500"
//                     : "border-primary focus:border-primary"
//                 } rounded-3xl border-2 text-right px-2 py-2 p-auto`}
//                 placeholder=" الاسم الأول *"
//               />
//               {!errors.firstName && watch("firstName") && (
//                 <span className="absolute left-4 top-2 text-green-500 w-6">
//                   {CorrectSign}
//                 </span>
//               )}
//             </div>

//             {/* error of firstName */}
//             <div className="flex flex-col gap-1 w-full order-none lg:order-3">
//               <div
//                 className={`transition-all duration-300 ease-in-out ${
//                   errors.firstName
//                     ? "opacity-100 translate-y-0"
//                     : "opacity-0 -translate-y-2"
//                 }`}
//               >
//                 {errors.firstName && (
//                   <p className="text-red-500 mx-auto text-sm text-[10px]">
//                     {errors.firstName.message}
//                   </p>
//                 )}
//               </div>
//             </div>

//             {/* lastName */}
//             <div className="relative flex flex-col gap-1 w-[290px] lg:w-[200px] order-none lg:order-2">
//               <input
//                 id="lastName"
//                 {...register("lastName", { required: true })}
//                 className={`focus:scale-105 caret-primary w-full pr-4 placeholder-[#707070] ${
//                   errors.lastName?.message
//                     ? "border-red-500 focus:border-red-500"
//                     : "border-primary focus:border-primary"
//                 } rounded-3xl border-2 text-right px-2 py-2 p-auto`}
//                 placeholder="اسم العائلة *"
//               />
//               {!errors.lastName && watch("lastName") && (
//                 <span className="absolute left-4 top-2 text-green-500 w-6">
//                   {CorrectSign}
//                 </span>
//               )}
//             </div>

//             {/* error of lastname */}
//             <div className="flex flex-col gap-1 w-full order-last">
//               <div
//                 className={`transition-all duration-300 ease-in-out ${
//                   errors.lastName
//                     ? "opacity-100 translate-y-0"
//                     : "opacity-0 -translate-y-2"
//                 }`}
//               >
//                 {errors.lastName && (
//                   <p className="text-red-500 mx-auto lg:text-base sm:text-sm text-[10px]">
//                     {errors.lastName.message}
//                   </p>
//                 )}
//               </div>
//             </div>
//           </div>

//           {/* email */}
//           <div className="relative flex flex-col gap-1 w-[290px] lg:w-[420px]">
//             <input
//               id="email"
//               {...register("email", { required: true })}
//               className={`focus:scale-105 caret-primary w-full pr-4 placeholder-[#707070] ${
//                 errors.email?.message
//                   ? "border-red-500 focus:border-red-500"
//                   : "border-primary focus:border-primary"
//               } rounded-3xl border-2 text-right px-2 py-2 p-auto`}
//               placeholder="البريد الإلكتروني *"
//             />
//             {!errors.email && watch("email") && (
//               <span className="absolute left-4 top-2 text-green-500 w-6">
//                 {CorrectSign}
//               </span>
//             )}
//             <div
//               className={`transition-all duration-300 ease-in-out ${
//                 errors.email?.message
//                   ? "opacity-100 translate-y-0"
//                   : "opacity-0 -translate-y-2"
//               }`}
//             >
//               {errors.email?.message && (
//                 <p className="text-red-500 mx-auto lg:text-base sm:text-sm text-[10px]">
//                   {errors.email?.message}
//                 </p>
//               )}
//             </div>
//           </div>
//           {/* nationalId */}
//           <div className="relative flex flex-col gap-1 w-[290px] lg:w-[420px]">
//             <input
//               id="nationalId"
//               maxLength={14}
//               {...register("nationalId", { required: true })}
//               className={`focus:scale-105 caret-primary w-full pr-4 placeholder-[#707070] ${
//                 errors.nationalId?.message
//                   ? "border-red-500 focus:border-red-500"
//                   : "border-primary focus:border-primary"
//               } rounded-3xl border-2 text-right px-2 py-2 p-auto`}
//               placeholder="رقم البطاقة"
//             />
//             {!errors.nationalId && watch("nationalId") && (
//               <span className="absolute left-4 top-2 text-green-500 w-6">
//                 {CorrectSign}
//               </span>
//             )}
//             <div
//               className={`transition-all duration-300 ease-in-out ${
//                 errors.nationalId?.message
//                   ? "opacity-100 translate-y-0"
//                   : "opacity-0 -translate-y-2"
//               }`}
//             >
//               {errors.nationalId?.message && (
//                 <p className="text-red-500 mx-auto lg:text-base sm:text-sm text-[10px]">
//                   {errors.nationalId?.message}
//                 </p>
//               )}
//             </div>
//           </div>
//           {/* birthOfDate */}
//           <div className="z-50 flex flex-col gap-1 w-[290px] lg:w-[420px] relative">
//             <DatePicker
//               id="birthdate"
//               className={`relative z-50 focus:scale-105 caret-primary w-full pr-4 placeholder-[#707070] ${
//                 errors.birthdate?.message
//                   ? "border-red-500 focus:border-red-500"
//                   : "border-primary focus:border-primary"
//               } rounded-3xl border-2 text-right px-2 py-2 p-auto pl-8`}
//               placeholder="تاريخ الميلاد *"
//               value={birthDate ? dayjs(birthDate) : null}
//               onChange={handleDateChange}
//               disabledDate={(current) => {
//                 return (
//                   current &&
//                   (current > dayjs() || current < dayjs("1950-01-01"))
//                 );
//               }}
//               format="YYYY-MM-DD"
//               showMonthDropdown
//               showYearDropdown
//               dropdownMode="select"
//             />
//             <div
//               className={`transition-all duration-300 ease-in-out ${
//                 errors.birthdate?.message
//                   ? "opacity-100 translate-y-0"
//                   : "opacity-0 -translate-y-2"
//               }`}
//             >
//               {errors.birthdate?.message && (
//                 <p className="text-red-500 mx-auto lg:text-base sm:text-sm text-[10px]">
//                   {errors.birthdate?.message}
//                 </p>
//               )}
//             </div>
//           </div>

//           {/* governorat */}
//           <div className="flex flex-col gap-1 w-[290px] lg:w-[420px]">
//             <Dropdown
//               controlClassName={`relative z-40 pr-7 flex items-center justify-between border-primary rounded-3xl border-2 text-right px-2 py-2 p-auto ${
//                 errors.governorate?.message && !gov
//                   ? "border-red-500 focus:border-red-500"
//                   : "border-primary focus:border-primary"
//               }`}
//               placeholderClassName={gov ? "text-black" : "text-[#707070]"}
//               options={govs.sort().map((gov) => ({
//                 value: gov._id,
//                 label: gov.name,
//               }))}
//               onChange={handleGovDropDownChange}
//               value={gov}
//               placeholder="أختر محافظتك *"
//               arrowClosed={
//                 <span className="text-[#707070] ml-2">&#x25BC;</span>
//               }
//               arrowOpen={<span className="text-primary ml-2">&#x25B2;</span>}
//               menuClassName="absolute z-10 top-9 rounded-b-3xl pt-3 w-[97%] mx-1 border-2 text-right px-2 py-1 shadow-xl overflow-y-auto"
//             />
//             <input
//               type="hidden"
//               {...register("governorate")}
//               value={gov}
//               name="governorate"
//               id="governorate"
//             />
//             <div
//               className={`transition-all duration-300 ease-in-out ${
//                 errors.governorate?.message && !gov
//                   ? "opacity-100 translate-y-0"
//                   : "opacity-0 -translate-y-2"
//               }`}
//             >
//               {errors.governorate?.message && !gov && (
//                 <p className="text-red-500 mx-auto lg:text-base sm:text-sm text-[10px]">
//                   {errors.governorate?.message}
//                 </p>
//               )}
//             </div>
//           </div>

//           {/* phone */}
//           <div className="relative flex flex-col gap-1 w-[290px] lg:w-[420px]">
//             <input
//               id="mobile"
//               maxLength={11}
//               type="text"
//               {...register("mobile", { required: true })}
//               className={`focus:scale-105 caret-primary w-full pr-4 placeholder-[#707070] ${
//                 errors.mobile?.message
//                   ? "border-red-500 focus:border-red-500"
//                   : "border-primary focus:border-primary"
//               } rounded-3xl border-2 text-right px-2 py-2 p-auto`}
//               placeholder="رقم التليفون *"
//             />
//             {!errors.mobile && watch("mobile") && (
//               <span className="absolute left-4 top-2 text-green-500 w-6">
//                 {CorrectSign}
//               </span>
//             )}
//             <div
//               className={`transition-all duration-300 ease-in-out ${
//                 errors.mobile?.message
//                   ? "opacity-100 translate-y-0"
//                   : "opacity-0 -translate-y-2"
//               }`}
//             >
//               {errors.mobile?.message && (
//                 <p className="text-red-500 mx-auto lg:text-base sm:text-sm text-[10px]">
//                   {errors.mobile?.message}
//                 </p>
//               )}
//             </div>
//           </div>

//           {/* Password */}
//           <div className="relative flex flex-col gap-1 w-[290px] lg:w-[420px]">
//             <input
//               id="password"
//               {...register("password", { required: true })}
//               type={showPassword ? "text" : "password"}
//               placeholder="كلمة المرور"
//               className={`focus:scale-105 caret-primary w-full pr-4 placeholder-[#707070] ${
//                 errors.password
//                   ? "border-red-500 focus:border-red-500"
//                   : "border-primary focus:border-primary"
//               } rounded-3xl border-2 text-right px-2 py-2 p-auto`}
//             />
//             {!errors.password && watch("password") && (
//               <span className="absolute left-4 top-2 text-green-500 w-6">
//                 {CorrectSign}
//               </span>
//             )}
//             {watch("password") && (
//               <div
//                 className={`absolute ${
//                   !errors.password ? "left-10" : "left-3"
//                 } top-2 cursor-pointer text-gray-500 hover:scale-105 transition-all duration-300 ease-in-out`}
//                 onClick={() => setShowPassword(!showPassword)}
//               >
//                 {!showPassword ? ShowPasswordIcon : HidePasswordIcon}
//               </div>
//             )}
//             <div
//               className={`transition-all duration-300 ease-in-out ${
//                 errors.password?.message
//                   ? "opacity-100 translate-y-0"
//                   : "opacity-0 -translate-y-2"
//               }`}
//             >
//               {errors.password?.message && (
//                 <p className="text-red-500 mx-auto lg:text-base sm:text-sm text-[10px]">
//                   {errors.password.message}
//                 </p>
//               )}
//             </div>
//             {!watch("password") && (
//               <p className="flex items-center justify-center gap-3 mt-2 font-sans text-sm antialiased font-normal leading-normal text-gray-700">
//                 <svg
//                   xmlns="http://www.w3.org/2000/svg"
//                   viewBox="0 0 24 24"
//                   fill="currentColor"
//                   className="w-10 h-10-mt-px"
//                 >
//                   <path
//                     fillRule="evenodd"
//                     d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm8.706-1.442c1.146-.573 2.437.463 2.126 1.706l-.709 2.836.042-.02a.75.75 0 01.67 1.34l-.04.022c-1.147.573-2.438-.463-2.127-1.706l.71-2.836-.042.02a.75.75 0 11-.671-1.34l.041-.022zM12 9a.75.75 0 100-1.5.75.75 0 000 1.5z"
//                     clipRule="evenodd"
//                   ></path>
//                 </svg>
//                 <span>
//                   أستخدم كلمة مرور قويه تحتوي علي الأقل 8 أحرف بها علي الأقل حرف
//                   كبير - حرف صغير -رقم -رمز خاص مثل !@#$%^&*()
//                 </span>
//               </p>
//             )}
//           </div>

//           {/* Confirm Password */}
//           <div className="relative flex flex-col gap-1 w-[290px] lg:w-[420px]">
//             <input
//               id="confirmPassword"
//               {...register("confirmPassword", { required: true })}
//               type={showConfirmPassword ? "text" : "password"}
//               placeholder="تأكيد كلمة المرور"
//               className={`focus:scale-105 caret-primary w-full pr-4 placeholder-[#707070] ${
//                 errors.confirmPassword
//                   ? "border-red-500 focus:border-red-500"
//                   : "border-primary focus:border-primary"
//               } rounded-3xl border-2 text-right px-2 py-2 p-auto`}
//             />
//             {!errors.confirmPassword && watch("confirmPassword") && (
//               <span className="absolute left-4 top-2 text-green-500 w-6">
//                 {CorrectSign}
//               </span>
//             )}
//             {watch("confirmPassword") && (
//               <div
//                 className={`absolute ${
//                   !errors.confirmPassword ? "left-10" : "left-3"
//                 } top-2 cursor-pointer text-gray-500 hover:scale-105 transition-all duration-300 ease-in-out`}
//                 onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//               >
//                 {!showConfirmPassword ? ShowPasswordIcon : HidePasswordIcon}
//               </div>
//             )}
//             <div
//               className={`transition-all duration-300 ease-in-out ${
//                 errors.confirmPassword?.message
//                   ? "opacity-100 translate-y-0"
//                   : "opacity-0 -translate-y-2"
//               }`}
//             >
//               {errors.confirmPassword?.message && (
//                 <p className="text-red-500 mx-auto lg:text-base sm:text-sm text-[10px]">
//                   {errors.confirmPassword.message}
//                 </p>
//               )}
//             </div>
//           </div>

//           {/* gender */}
//           <div className="flex flex-col gap-3 justify-start items-start w-[290px] lg:w-[420px]">
//             <span className="font-semibold text-[15px] lg:text-[20px] text-primary">
//               النوع *
//             </span>
//             <div className="flex flex-col">
//               <div className="relative flex justify-between gap-10 items-center mx-auto">
//                 {choicesGender.map((choice, index) => (
//                   <div key={index} className="flex items-center gap-2">
//                     <label
//                       className="font-medium text-[15px] lg:text-[20px] text-primary"
//                       htmlFor={`gender-${index}`}
//                     >
//                       {choice}
//                     </label>
//                     <input
//                       type="radio"
//                       id={`gender-${index}`}
//                       value={choice}
//                       {...register("gender", { required: "هذا الحقل مطلوب" })}
//                       className="rounded-full h-5 w-5 appearance-none border-2 border-neutral-300 outline-none checked:border-primary checked:bg-primary hover:cursor-pointer focus:ring-0 focus:ring-offset-0"
//                       onChange={handleGenderChange}
//                     />
//                   </div>
//                 ))}
//               </div>
//               <div
//                 className={`transition-all duration-300 ease-in-out ${
//                   errors.gender
//                     ? "opacity-100 translate-y-0"
//                     : "opacity-0 -translate-y-2"
//                 }`}
//               >
//                 {errors.gender && !gender && (
//                   <p className="text-red-500 mx-auto lg:text-base sm:text-sm text-[10px]">
//                     {errors.gender.message}
//                   </p>
//                 )}
//               </div>
//             </div>
//           </div>

//           {/* interested */}
//           <div className="flex flex-col gap-3 justify-start items-start w-[290px] lg:w-[420px]">
//             <span className="font-semibold text-[15px] lg:text-[20px] text-primary">
//               انت مهتم بالمحتوى الخاص بــ: *
//             </span>
//             <div className="grid grid-cols-2 sm:grid-cols-3 items-center gap-x-14 gap-y-2">
//               {interests.map((targetGroup) => (
//                 <div
//                   key={targetGroup._id}
//                   className="relative flex items-center justify-between w-24 lg:w-28"
//                 >
//                   <label
//                     className="font-medium text-[15px] lg:text-[20px] text-primary"
//                     htmlFor={`interest-${targetGroup._id}`}
//                   >
//                     {targetTypeToArabic[targetGroup.type] || targetGroup.type}
//                   </label>
//                   <Controller
//                     name="interests"
//                     control={control}
//                     render={({ field }) => (
//                       <input
//                         type="checkbox"
//                         id={`interest-${targetGroup._id}`}
//                         checked={choosenInterests.includes(targetGroup._id)}
//                         onChange={(e) => {
//                           handleCheckboxChange(e, targetGroup._id);
//                           field.onChange(e);
//                         }}
//                         className="rounded-md h-5 w-5 appearance-none border-2 border-neutral-300 outline-none checked:border-primary checked:bg-primary hover:cursor-pointer focus:ring-0 focus:ring-offset-0"
//                       />
//                     )}
//                   />
//                 </div>
//               ))}
//             </div>
//             <div
//               className={`transition-all duration-300 ease-in-out ${
//                 errors.interests?.message
//                   ? "opacity-100 translate-y-0"
//                   : "opacity-0 -translate-y-2"
//               }`}
//             >
//               {errors.interests?.message && (
//                 <p className="text-red-500 mx-auto lg:text-base sm:text-sm text-[10px]">
//                   يجب اختيار اهتمام واحد على الأقل
//                 </p>
//               )}
//             </div>
//           </div>
//         </div>
//         <div className="flex flex-col justify-center items-center gap-2 my-4 w-[290px] lg:w-[420px] mx-auto">
//           <Button
//             type="submit"
//             className={`font-bold text-[18px] rounded-3xl py-2 px-10 bg-primary text-white`}
//           >
//             إنشئ حساب
//           </Button>
//           <div>
//             <span className="font-normal text-[16px] mx-1">
//               لديك حساب بالفعل؟
//             </span>
//             <Button
//               type="button"
//               onClick={() => handleIndex(2)}
//               className="text-primary underline-offset-[6px] underline font-normal text-[16px] hover:scale-105 transition-all"
//             >
//               تسجيل دخول
//             </Button>
//           </div>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default SignUpForm;
