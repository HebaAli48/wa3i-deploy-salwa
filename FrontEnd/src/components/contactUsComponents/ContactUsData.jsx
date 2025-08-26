import React from "react";
import Mail from "../../assets/images/mail.svg";
import Phone from "../../assets/images/phone.svg";

const ContactUsData = () => {
  return (
    <div className="flex flex-col items-start justify-start  gap-y-4 border-t-2 lg:border-t-0 lg:border-r-2 border-slate-200 pt-14 lg:pt-0 lg:ps-14 lg:h-full mx-10 lg:mx-0 drop-shadow-md shadow-black">
      {/* Title for the contact information section */}
      <p className="font-extrabold text-[23px] text-right lg:text-[30px] text-primary">
        {" "}
        يمكنكم أيضا التواصل معنا عن طريق{" "}
      </p>

      {/* Email contact information */}
      <div className="flex flex-row gap-x-2 items-center justify-center">
        <div>
          <img src={Mail} />
        </div>
        <p className="font-normal text-[#666666] text-[22px]">
          البريد الإلكتروني
        </p>
      </div>

      {/* Phone contact information */}
      <div className="flex flex-row gap-x-2 items-center justify-center">
        <div>
          <img src={Phone} />
        </div>
        <p className="font-normal text-[#666666] text-[22px]">رقم التليفون</p>
      </div>
    </div>
  );
};

export default ContactUsData;
