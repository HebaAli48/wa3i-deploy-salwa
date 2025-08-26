import React, { useContext, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { CollapsedContext } from "../../../utils/MenuContext";
import Tab from "../../UI/Tabs";
import {
  WomenThemeColor,
  elderlyThemeColor,
  ParentsThemeColor,
  TeachersThemeColor,
  YouthThemeColor,
  ChildrenThemeColor,
} from "../../../utils/Colors";
import { MenuBar } from "../../../utils/Icons";

const TargetGroupHeader = () => {
  const isCollapsed = useSelector((state) => state.menu.isCollapsed);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [activeAccordion, setActiveAccordion] = useState(null);
  const dispatch = useDispatch();

  const targetGroupData = [
    {
      id: 0,
      title: "أطفال",
      color: `[${ChildrenThemeColor}]`,
      link: "/children",
    },
    {
      id: 1,
      title: "شباب",
      color: `[${YouthThemeColor}]`,
      link: "/youth",
    },
    {
      id: 2,
      title: "المعلمين",
      color: `[${TeachersThemeColor}]`,
      link: "/teachers",
    },
    {
      id: 3,
      title: "أباء ووصاه",
      color: `[${ParentsThemeColor}]`,
      link: "/parents",
    },
    {
      id: 4,
      title: "كبار السن",
      color: `[${elderlyThemeColor}]`,
      link: "/elderly",
    },
    {
      id: 5,
      title: "سيدات",
      color: `[${WomenThemeColor}]`,
      link: "/women",
    },
  ];

  const navbarLinks = [
    {
      id: "about",
      title: "من نحن",
      items: [
        { id: 1, name: "نبذة عن المبادرة", linkTo: "/aboutus" },
        { id: 2, name: "أليات تنفيذ المبادرة", linkTo: "/pillarsmain" },
        { id: 3, name: "الأنشطة", linkTo: "/activities" },
        { id: 4, name: "الشركاء", linkTo: "/partners" },
        { id: 5, name: "مخرجات المشروع", linkTo: "/outputs" },
      ],
    },
    {
      id: "events",
      title: "فعاليات",
      link: "/events",
    },
    {
      id: "topics",
      title: "مواضيع هامة",
      link: "/importanttopics",
    },
    {
      id: "resources",
      title: "مصادر المعرفة والدعم",
      items: [
        { id: 1, name: "الادلة الارشادية", linkTo: "/guidelines" },
        { id: 2, name: "أدوات توعية تفاعلية", linkTo: "/awarenessTools" },
        { id: 3, name: "كورسات تدريبية", linkTo: "/courses" },
        { id: 4, name: "ادلة واعي للأمان", linkTo: "/safetyguides" },
        { id: 5, name: "الدراسات و الأبحاث", linkTo: "/research" },
      ],
    },
  ];

  const toggleAccordion = (id) => {
    setActiveAccordion(activeAccordion === id ? null : id);
  };

  return (
    <div className={`${isCollapsed ? "block" : "hidden sm:block"}`}>
      {/* Target Group Tabs - Always visible */}
      <div
        className={`flex ${
          isCollapsed ? "flex-col w-full" : "flex-row gap-[1px]"
        } items-center justify-center z-10 relative`}
      >
        {targetGroupData.map((data) => (
          <Tab
            key={data.id}
            title={data.title}
            color={data.color}
            link={data.link}
          />
        ))}

        {/* Collapsed Menu Accordion - Only shown when collapsed */}
        {isCollapsed && (
          <div className="w-full pt-4 z-50 bg-white rounded-b-lg shadow-xl overflow-hidden border-2 border-t-gray-100 ">
            <div className="mx-auto">
              {navbarLinks.map((link) => (
                <div
                  key={link.id}
                  className="last:rounded-b-lg flex flex-col items-center w-full bg-white border-b-[0.5px] border-gray-100 "
                >
                  {link.items ? (
                    <>
                      <button
                        onClick={() => toggleAccordion(link.id)}
                        className="w-full px-4 py-3 flex justify-center items-center gap-2 text-center font-semibold text-primary hover:bg-primary hover:text-white transition-all duration-300 group"
                      >
                        <span className="text-center">{link.title}</span>
                        <span
                          className={`transform transition-transform duration-300 ${
                            activeAccordion === link.id ? "rotate-180" : ""
                          } group-hover:text-white`}
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-4 w-4 text-primary group-hover:text-white"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 9l-7 7-7-7"
                            />
                          </svg>
                        </span>
                      </button>
                      <div
                        className={`w-full overflow-hidden transition-all duration-300 ease-in-out ${
                          activeAccordion === link.id ? "max-h-96" : "max-h-0"
                        }`}
                      >
                        <div className="flex flex-col items-center">
                          {link.items.map((item) => (
                            <NavLink
                              key={item.id}
                              to={item.linkTo}
                              className={({ isActive }) =>
                                `w-full px-6 py-3 text-sm text-gray-600 hover:bg-gray-50 text-center transition-all duration-200 ${
                                  isActive
                                    ? "bg-primary text-white font-medium"
                                    : "hover:bg-gray-50"
                                }`
                              }
                            >
                              {item.name}
                            </NavLink>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : (
                    <NavLink
                      to={link.link}
                      className={({ isActive }) =>
                        `w-full px-4 py-3 text-center font-semibold text-primary hover:bg-primary hover:text-white transition-all duration-300 ${
                          isActive ? "bg-primary text-white" : "text-gray-700"
                        }`
                      }
                    >
                      {link.title}
                    </NavLink>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TargetGroupHeader;
