import React, { useState, useEffect } from "react";
import SearchBar from "../../SearchBar";
import Menu1 from "../../Menu";
import LeftSideMenu from "../../LeftSideMenu";
import DropDown from "../../DropDown";
import SignInButton from "../../SignInButton";
import Tab from "../../UI/Tabs";
import NavbarLink from "../../UI/NavbarLink";
import Logo from "../../UI/Logo";
import { useNavigate } from "react-router-dom";
import { Disclosure } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { useLocation } from "react-router-dom";
function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}
const Navbar = ({
  showLeftMenu,
  showRightMenu,
  items,
  index,
  leftMenuItems,
  showLeftDropDown,
  rightSideMenuTitle,
}) => {
  const [state, setState] = useState("");
  const location = useLocation();
  const products = [
    { name: "نبذة عن المبادرة", href: "/aboutus" },
    {
      name: "أليات تنفيذ المبادرة ",
      description: "Speak directly to your customers",
      href: "/pillarsmain",
    },
    {
      name: "الأنشطة",
      description: "Your customers’ data will be safe and secure",
      href: "/activities",
    },
    {
      name: "الشركاء",
      description: "Connect with third-party tools",
      href: "/partners",
    },
    {
      name: "مخرجات المشروع",
      description: "Build strategic funnels that will convert",
      href: "/outputs",
    },
  ];
  const callsToAction = [
    { name: "الادلة الارشادية", href: "/guidelines" },
    { name: "أدوات توعية تفاعلية", href: "/awarenessTools" },
    { name: "كورسات تدريبية", href: "/courses" },
    { name: "ادلة واعي للأمان", href: "/safetyguides" },
    { name: "الدراسات و الأبحاث", href: "/research" },
  ];
  const navigate = useNavigate();

  useEffect(() => {
    setState((prevState) => {
      const newState = location.pathname.substring(1);
      return newState;
    });
  }, [location.pathname]);
  return (
    <>
      <div className=" z-40 hidden lg:block">
        <div className="flex flex-col right-0 left-0">
          {/* the navBar */}
          <div className="flex  items-start gap-5 pr-20 pt-2 h-[50px] z-30 bg-primary rounded-b-[28px]">
            <NavbarLink to={"/aboutus"} text="من  نحن" />
            <NavbarLink to={"/events"} text="فعاليات" />
            <NavbarLink to={"/keytopics"} text=" مواضيع هامة" />
            <NavbarLink to={"/guidelines"} text=" مصادرالمعرفة والدعم" />
          </div>
          {/* targetGroups */}
          <div className=" flex flex-row items-center justify-center z-10">
            <div className="">
              {showRightMenu && (
                <Menu1
                  title={rightSideMenuTitle}
                  items={items}
                  align="right-0"
                  index={index}
                />
              )}
            </div>
            <Tab
              title="سيدات"
              classname={`hover:text-white hover:bg-[#C63030]`}
              link="/women"
            />
            <Tab
              title="كبار السن"
              classname={`hover:text-white hover:bg-[#07A0A0]`}
              link="/elderly"
            />
            <Tab
              title="آباء و وصاه"
              classname={`hover:text-white hover:bg-[#DB7575]`}
              link="/parents"
            />
            <Tab
              title="المعلمين"
              classname={`hover:text-white hover:bg-[#C1A633]`}
              link="/teachers"
            />
            <Tab
              title="شباب"
              classname={`hover:text-white hover:bg-[#64508C]`}
              link="/youth"
            />
            <Tab
              title="اطفال"
              classname={`hover:text-white hover:bg-[#78D5D7]`}
            />
            {showLeftMenu && (
              <LeftSideMenu align="left-0" items={leftMenuItems} />
            )}
            {showLeftDropDown && (
              <DropDown
                title=" ابحث بالفئة"
                align="left-0"
                items={leftMenuItems}
              />
            )}
          </div>
        </div>
      </div>

      {/* menuicon */}
      <div className="block lg:hidden z-40">
        <Disclosure as="nav" className="bg-white shadow z-40">
          {({ open }) => (
            <>
              <div className="mx-auto  max-w-7xl px-2 sm:px-4 lg:px-8">
                <div className="flex h-16  justify-between">
                  <div className="flex px-2 lg:px-0">
                    <div className="flex flex-shrink-0 items-center">
                      <Logo />
                    </div>
                  </div>
                  <div className="flex items-center lg:hidden">
                    {/* Mobile menu button */}
                    <Disclosure.Button className="relative inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary">
                      <span className="absolute -inset-0.5" />
                      <span className="sr-only">Open main menu</span>
                      {open ? (
                        <XMarkIcon
                          className="block h-6 w-6"
                          aria-hidden="true"
                        />
                      ) : (
                        <Bars3Icon
                          className="block h-6 w-6"
                          aria-hidden="true"
                        />
                      )}
                    </Disclosure.Button>
                  </div>
                </div>
              </div>

              {/* mobile view */}
              <Disclosure.Panel className="lg:hidden z-40">
                <div className="space-y-1 pb-3 pt-2">
                  {/* Current: "bg-indigo-50 border-indigo-500 text-indigo-700", Default: "border-transparent text-gray-600 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-800" */}
                  <Disclosure as="div" className="">
                    {({ open }) => (
                      <>
                        <Disclosure.Button
                          className={` flex flex-row w-full items-end justify-end border-r-4  text-gray-600 py-2 pl-3 pr-4 text-base font-medium border-primary  ${
                            state == "aboutus" ||
                            state == "pillarsmain" ||
                            state == "activities" ||
                            state == "partners" ||
                            state == "outputs"
                              ? "text-primary bg-indigo-50"
                              : ""
                          }`}
                        >
                          من نحن
                        </Disclosure.Button>
                        <Disclosure.Panel className="mt-2 space-y-2">
                          {[...products].map((item) => (
                            <Disclosure.Button
                              key={item.name}
                              as="a"
                              onClick={() => navigate(item.href)}
                              className="flex flex-row w-full items-end justify-end border-r-4  py-2 pl-3 pr-4 text-sm font-medium text-gray-400 hover:border-gray-300 hover:bg-gray-50 hover:text-gray-800 "
                            >
                              {item.name}
                            </Disclosure.Button>
                          ))}
                        </Disclosure.Panel>
                      </>
                    )}
                  </Disclosure>
                  <Disclosure.Button
                    as="a"
                    onClick={() => navigate("/events")}
                    className={`flex flex-row w-full items-end justify-end  border-r-4  py-2 pl-3 pr-4 text-base font-medium  hover:border-gray-300 hover:bg-gray-50 hover:text-gray-800 border-primary ${
                      state == "events"
                        ? "border-primary text-primary bg-indigo-50"
                        : " text-gray-600"
                    } `}
                  >
                    فعاليات
                  </Disclosure.Button>
                  <Disclosure.Button
                    as="a"
                    onClick={() => navigate("/keytopics")}
                    className={`flex flex-row w-full items-end justify-end border-r-4  py-2 pl-3 pr-4 text-base font-medium  hover:border-gray-300 hover:bg-gray-50 hover:text-gray-800 border-primary  ${
                      state == "keytopics"
                        ? "border-primary text-primary bg-indigo-50"
                        : " text-gray-600"
                    } `}
                  >
                    مواضيع هامة
                  </Disclosure.Button>
                  <Disclosure as="div" className="">
                    {({ open }) => (
                      <>
                        <Disclosure.Button
                          className={` flex flex-row w-full items-end justify-end border-r-4  py-2 pl-3 pr-4 text-base font-medium border-primary ${
                            state == "guidelines" ||
                            state == "awarenessTools" ||
                            state == "courses" ||
                            state == "safetyguides" ||
                            state == "research"
                              ? "border-primary text-primary bg-indigo-50"
                              : " text-gray-600"
                          } `}
                        >
                          مصادرالمعرفة والدعم
                        </Disclosure.Button>
                        <Disclosure.Panel className="mt-2 space-y-2">
                          {[...callsToAction].map((item) => (
                            <Disclosure.Button
                              key={item.name}
                              as="a"
                              onClick={() => navigate(item.href)}
                              className="flex flex-row w-full items-end justify-end border-r-4  py-2 pl-3 pr-4 text-sm font-medium text-gray-400 hover:border-gray-300 hover:bg-gray-50 hover:text-gray-800"
                            >
                              {item.name}
                            </Disclosure.Button>
                          ))}
                        </Disclosure.Panel>
                      </>
                    )}
                  </Disclosure>
                  <Disclosure.Button
                    as="a"
                    onClick={() => navigate("/women")}
                    className={`flex flex-row w-full items-end justify-end border-r-4  py-2 pl-3 pr-4 text-base font-medium  hover:border-gray-300 hover:bg-gray-50 hover:text-gray-800 border-[#C63030] ${
                      state == "women"
                        ? "border-[#C63030] text-[#C63030] bg-red-100"
                        : " text-gray-600"
                    } `}
                  >
                    سيدات
                  </Disclosure.Button>
                  <Disclosure.Button
                    as="a"
                    onClick={() => navigate("/elderly")}
                    className={` flex flex-row w-full items-end justify-end border-r-4  py-2 pl-3 pr-4 text-base font-medium  hover:border-gray-300 hover:bg-gray-50 hover:text-gray-800 border-[#07A0A0] ${
                      state == "elderly"
                        ? "border-[#07A0A0] text-[#07A0A0] bg-green-100"
                        : " text-gray-600"
                    } `}
                  >
                    كبار السن
                  </Disclosure.Button>
                  <Disclosure.Button
                    as="a"
                    onClick={() => navigate("/parents")}
                    className={` flex flex-row w-full items-end justify-end border-r-4  py-2 pl-3 pr-4 text-base font-medium  hover:border-gray-300 hover:bg-gray-50 hover:text-gray-800 border-[#DB7575] ${
                      state == "parents"
                        ? "border-[#DB7575] text-[#DB7575] bg-pink-100"
                        : " text-gray-600"
                    }`}
                  >
                    آباء و وصاه
                  </Disclosure.Button>
                  <Disclosure.Button
                    as="a"
                    onClick={() => navigate("/teachers")}
                    className={` flex flex-row w-full items-end justify-end border-r-4 py-2 pl-3 pr-4 text-base font-medium  hover:border-gray-300 hover:bg-gray-50 hover:text-gray-800 border-[#C1A633] ${
                      state == "teachers"
                        ? "border-[#C1A633] text-[#C1A633] bg-yellow-100"
                        : " text-gray-600"
                    }`}
                  >
                    المعلمين
                  </Disclosure.Button>
                  <Disclosure.Button
                    as="a"
                    onClick={() => navigate("/youth")}
                    className={` flex flex-row w-full items-end justify-end border-r-4  py-2 pl-3 pr-4 text-base font-medium  hover:border-gray-300 hover:bg-gray-50 hover:text-gray-800 border-[#64508C] ${
                      state == "youth"
                        ? "border-[#64508C] text-[#64508C] bg-purple-100"
                        : " text-gray-600"
                    }`}
                  >
                    شباب
                  </Disclosure.Button>
                  <Disclosure.Button
                    as="a"
                    className={` flex flex-row w-full items-end justify-end border-r-4  py-2 pl-3 pr-4 text-base font-medium  hover:border-gray-300 hover:bg-gray-50 border-[#78d5d7] hover:text-gray-800`}
                  >
                    اطفال
                  </Disclosure.Button>
                </div>
                <div className="border-t border-gray-200 pb-3 mr-5">
                  <SearchBar />
                  <div className="mt-3 space-y-1"></div>
                </div>
              </Disclosure.Panel>
              {showLeftDropDown && (
                <DropDown
                  title=" ابحث بالفئة"
                  align="left-0"
                  items={leftMenuItems}
                />
              )}
              {showLeftMenu && (
                <DropDown
                  title="مصادر اخرى"
                  align="left-0"
                  items={leftMenuItems}
                />
              )}
            </>
          )}
        </Disclosure>
      </div>
    </>
  );
};

export default Navbar;
