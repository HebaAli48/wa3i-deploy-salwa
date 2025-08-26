import React from "react";
import image from "../../assets/images/logo.png";
import { useNavigate } from "react-router-dom";
const Logo = () => {
  const navigate = useNavigate();
  return (
    <img
      onClick={() => navigate("/")}
      src={image}
      className="h-16    cursor-pointer  "
    />
  );
};

export default Logo;
