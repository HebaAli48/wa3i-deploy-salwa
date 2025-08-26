import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import contactUsSchema from "../../models/ContactUsSchema";
import Button from "../Button";
import { CorrectSign } from "../../utils/Icons";
import { createNewMessage } from "../../apis/messageApi";
import { toast } from "react-toastify";

const ContactUsForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isDirty, isValid },
    reset,
    setError,
    watch,
  } = useForm({
    resolver: yupResolver(contactUsSchema),
    mode: "onChange", // Validate the form on change
  });
  useEffect(() => {
    // localStorage.setItem(
    //   "token",
    //   "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY3ZmNjODRlNDEzZjhiYjhjMjVmZTcxZSIsImlhdCI6MTc0NDYzMjM4N30.7njA1WLcvCq5PD6pNmODrzDco281wzavpV26U2on0nQ"
    // );

    const token = localStorage.getItem("token");
  }, []);
  // const onSubmit = (data) => {
  //   console.log(data);
  // };
  const onSubmit = async (data) => {
    const token = localStorage.getItem("token");
    console.log("🚀 ~ onSubmit ~ token:", token);

    try {
      console.log(data);

      const response = await createNewMessage(data);
      console.log("🚀 Message created:", response);
      reset();
      toast.success("✅ تم إرسال رسالتك بنجاح!");
    } catch (error) {
      // Errors will be handled by interceptor
    }
  };
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col items-center lg:items-start justify-start gap-y-4"
    >
      {/* Title for the inquiries, complaints, and suggestions section */}
      <p className="font-extrabold text-[20px] text-right md:text-[30px] text-primary mb-10">
        الاستفسارات و الشكاوى و المقترحات
      </p>

      {/* Input fields for name, email, and last name */}
      <div className="flex flex-col items-start justify-center gap-y-4 w-full">
        {/* firstName */}
        <div className=" relative flex flex-col gap-1  w-full">
          <input
            id="firstName"
            {...register("firstName", { required: true })}
            className={` focus:scale-105 caret-primary w-full pr-4 placeholder-[#707070] ${
              errors.firstName?.message
                ? "border-red-500 focus:border-red-500"
                : "border-primary focus:border-primary"
            } rounded-3xl border-2 text-right px-2 py-2 p-auto`}
            placeholder="الاسم الأول"
          />
          {!errors.firstName && watch("firstName") && (
            <span className="absolute left-4 top-2 text-green-500 w-6 ">
              {CorrectSign}
            </span>
          )}{" "}
          <div
            className={`transition-all duration-300 ease-in-out ${
              errors.firstName
                ? "opacity-100 translate-y-0"
                : "opacity-0 -translate-y-2"
            }`}
          >
            {errors.firstName && firstName && (
              <p className="text-red-500 mx-auto text-sm text-[10px]">
                {errors.firstName.message}
              </p>
            )}
          </div>
        </div>

        {/* lastName */}
        <div className="relative flex flex-col gap-1  w-full ">
          <input
            id="lastName"
            {...register("lastName", { required: true })}
            className={`focus:scale-105 caret-primary w-full pr-4 placeholder-[#707070] ${
              errors.lastName?.message
                ? "border-red-500 focus:border-red-500"
                : "border-primary focus:border-primary"
            } rounded-3xl border-2 text-right px-2 py-2 p-auto`}
            placeholder="اسم العائلة"
          />
          {!errors.lastName && watch("lastName") && (
            <span className="absolute left-4 top-2 text-green-500 w-6 ">
              {CorrectSign}
            </span>
          )}{" "}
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

        {/* email */}
        <div className="relative flex flex-col gap-1  w-full">
          <input
            id="email"
            {...register("email", { required: true })}
            className={`focus:scale-105 caret-primary w-full pr-4 placeholder-[#707070] ${
              errors.email?.message
                ? "border-red-500 focus:border-red-500"
                : "border-primary focus:border-primary"
            } rounded-3xl border-2 text-right px-2 py-2 p-auto`}
            placeholder="البريد الإلكتروني"
          />
          {!errors.email && watch("email") && (
            <span className="absolute left-4 top-2 text-green-500 w-6 ">
              {CorrectSign}
            </span>
          )}{" "}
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
        {/* Textarea for complaints or suggestions */}
        <div className="relative flex flex-col gap-1  w-full">
          <textarea
            id="content"
            maxLength={100}
            {...register("content", { required: true })}
            rows="4"
            className={`focus:scale-105 caret-primary w-full pr-4 placeholder-[#707070] ${
              errors.content?.message
                ? "border-red-500 focus:border-red-500"
                : "border-primary focus:border-primary"
            } rounded-3xl border-2 text-right px-2 py-2 p-auto`}
            placeholder="الشكوى او المقترح"
          ></textarea>
          {!errors.content && watch("content") && (
            <span className="absolute left-4 top-2 text-green-500 w-6 ">
              {CorrectSign}
            </span>
          )}{" "}
          <div
            className={`transition-all duration-300 ease-in-out ${
              errors.content?.message
                ? "opacity-100 translate-y-0"
                : "opacity-0 -translate-y-2"
            }`}
          >
            {errors.content?.message && (
              <p className="text-red-500 mx-auto lg:text-base sm:text-sm text-[10px]">
                {errors.content?.message}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Submit button */}
      <div className="flex items-start justify-start w-full mt-10">
        <Button
          type="submit"
          className={` font-bold text-[18px] rounded-3xl py-2 px-10 bg-primary text-white w-full`}
        >
          أرسل
        </Button>
      </div>
    </form>
  );
};

export default ContactUsForm;
