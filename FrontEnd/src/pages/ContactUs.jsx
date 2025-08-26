import React from "react";
import Ellipse from "../assets/images/Ellipse.png";
import EllipseHeader from "../components/EllipseHeader";
import ContactUsForm from "../components/contactUsComponents/ContactUsForm";
import ContactUsData from "../components/contactUsComponents/ContactUsData";

const ContactUs = () => {
  return (
    <div className="left-0 right-0">
      {/* Header component with title and Ellipse image */}
      <EllipseHeader title="تواصلوا معنا" ellipse={Ellipse} />
      <div className="flex  flex-col justify-center w-full items-center mt-16 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center lg:items-start gap-x-14 gap-y-14  mx-10">
          {/* Section for inquiries, complaints, and suggestions */}

          <ContactUsForm />
          {/* Section with contact information */}
          <ContactUsData />
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
