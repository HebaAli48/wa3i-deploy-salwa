import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

import background from "../../../assets/images/FooterBg.png";
import { FaceBook, LinkedIn } from "../../../utils/Icons";
import svg from "../../../assets/images/pattern-03.svg";

import LeftArrowButton from "../../UI/LeftArrowButton";
import AccountPopUp from "./../../loginRegisterForgetPasswordFormsComponents/AccountPopUp";
const Footer = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();
  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };
  // const footerData = [
  //   {
  //     id: 0,
  //     title: "تابعونا علي",
  //     description:
  //       "لوريم ايبسوم دولار سيت أميت كونسيكتيتور أدايبا يسكينج أليايت,سيت دو أيوسمود تيمبور أنكايديديونتيوت لابوري ات دولار ماجنا أليكيوا ",
  //     logo: [FaceBook, LinkedIn],
  //   },
  //   {
  //     id: 1,

  //     title: " سجل الآن",
  //     description:"يبسوم ولايزال المعيار للنص الشكلي منذ القرن الخامس عشر عندما قامت مطبعة مجهولة برص مجموعة من الأحرف بشكل عشوائي أخذتها من نص، لتكوّن كتيّب بمثابة دليل او .",
  //     button: "                 تسجيل دخول ",
  //   },
  //   {
  //     id: 2,

  //     title: "                 نشرة واعي",
  //     description:"يبسوم ولايزال المعيار للنص الشكلي منذ القرن الخامس عشر عندما قامت مطبعة مجهولة برص مجموعة من الأحرف بشكل عشوائي أخذتها من نص، لتكوّن كتيّب بمثابة دليل او .",
  //     buttonTitle: "تقويم الشهر",
  //   },
  //   {
  //     id: 3,

  //     title: "المكتبه",
  //     description:
  //       "لوريم ايبسوم دولار سيت أميت كونسيكتيتور أدايبا يسكينج أليايت,سيت دو أيوسمود تيمبور أنكايديديونتيوت لابوري ات دولار ماجنا أليكيوا ",
  //     buttonTitle: "تسجيل دخول",
  //   },
  // ];
  return (
    <>
      <AccountPopUp index={2} isOpen={isModalOpen} closeModal={closeModal} />

      <div className="relative   ">
        <div className="absolute grid grid-cols-1 xs:gap-10 sm:grid-cols-2  lg:grid-cols-4  px-8 py-3 content-center  ">
          <div className="flex flex-col gap-y-1  pb-2 lg:h-44 items-start  justify-center">
            <p className="   text-[25px] font-bold leading-8 text-right text-primary">
              سجل الآن
            </p>
            <p className="   text-[10px]  font-normal leading-5 text-right text-primary">
              يبسوم ولايزال المعيار للنص الشكلي منذ القرن الخامس عشر عندما قامت
              مطبعة مجهولة برص مجموعة من الأحرف بشكل عشوائي أخذتها من نص، لتكوّن
              كتيّب بمثابة دليل او .
            </p>
            <LeftArrowButton onClick={openModal}>تسجيل دخول</LeftArrowButton>
          </div>

          <div className="flex flex-col gap-y-1 pb-2 lg:h-44 items-start  justify-center">
            <p className="   text-[25px] font-bold leading-8 text-right text-primary">
              نشرة واعي
            </p>
            <p className="   text-[10px]  font-normal leading-5 text-right text-primary">
              يبسوم ولايزال المعيار للنص الشكلي منذ القرن الخامس عشر عندما قامت
              مطبعة مجهولة برص مجموعة من الأحرف بشكل عشوائي أخذتها من نص، لتكوّن
              كتيّب بمثابة دليل أو
            </p>

            <input
              placeholder="برجاء إدخال بريدك الإلكتروني"
              className=" placeholder-primary bg-transparent ring-1 pl-2 text-right border-0 px-1 xs:px-3 ring-primary  py-2 w-fit rounded-xl text-primary text-[10px] xs:text-[18px] focus:outline-none   font-normal "
            />
          </div>

          <div className="flex flex-col gap-y-1 pb-2 lg:h-44 items-start  justify-center">
            <p className="   text-[25px] font-bold leading-8 text-right text-primary">
              استفسارات
            </p>
            <p className="   text-[10px]  font-normal leading-5 text-right text-primary">
              يبسوم ولايزال المعيار للنص الشكلي منذ القرن الخامس عشر عندما قامت
              مطبعة مجهولة برص مجموعة من الأحرف بشكل عشوائي أخذتها من نص، لتكوّن
              كتيّب بمثابة دليل أو
            </p>
            <LeftArrowButton onClick={() => navigate("/contactus")}>
              تواصلوا معنا
            </LeftArrowButton>
          </div>

          <div className="flex flex-col gap-y-1 pb-2 lg:h-44 items-start  justify-center">
            <p className="   text-[25px] font-bold leading-8 text-right text-primary">
              تابعونا على{" "}
            </p>
            <p className="   text-[10px]  font-normal leading-5 text-right text-primary">
              يبسوم ولايزال المعيار للنص الشكلي منذ القرن الخامس عشر عندما قامت
              مطبعة مجهولة برص مجموعة من الأحرف بشكل عشوائي أخذتها من نص، لتكوّن
              كتيّب بمثابة دليل أو
            </p>
            <div className="flex flex-row gap-x-3 -mx-5 w-full items-center justify-center">
              {FaceBook}
              {LinkedIn}
            </div>
          </div>
        </div>

        <div className="w-full overflow-x-hidden overflow-y-hidden block h-fit md:h-96 lg:h-60">
          <div className="bg-[#2EE5C2] flex w-full">
            <div
              className="h-[700px] w-full bg-repeat bg-center"
              style={{
                backgroundImage: `url(${svg})`, // Replace `svg` with your SVG URL
              }}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
