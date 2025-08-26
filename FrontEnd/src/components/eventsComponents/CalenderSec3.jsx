// src/pages/CalenderSec3.jsx
import React, { useEffect, useState } from "react";
import Calendar from "./Calendar";
import {
  WomenThemeColor,
  elderlyThemeColor,
  ParentsThemeColor,
  TeachersThemeColor,
  YouthThemeColor,
  ChildrenThemeColor,
} from "../../utils/Colors";
import { getAllEvents } from "../../apis/eventApi";
import { formatDate } from "../../utils/DateFormate";
import { targetTypeToArabic, translations } from "../../utils/localization";

const CalenderSec3 = () => {
  const [eventsData, setEventsData] = useState(null);

  // Group events by target group type
  const groupEventsByTargetGroup = (events) => {
    const grouped = {};

    events.forEach((event) => {
      event.targetGroups.forEach((tg) => {
        const tgKey = tg.type;

        if (!grouped[tgKey]) {
          grouped[tgKey] = [];
        }

        grouped[tgKey].push({
          ...event,
          dateKey: formatDate(event.eventStart_at),
          targetGroupKey: tgKey,
        });
      });
    });

    return grouped;
  };

  // Get unique dates per target group
  const getUniqueDates = (eventsForGroup) => {
    if (!eventsForGroup || !Array.isArray(eventsForGroup)) return [];
    return [...new Set(eventsForGroup.map((event) => event.dateKey))];
  };

  const targetGroups = [
    {
      title: "عنوان",
      to: "/parents",
      targetGroup: targetTypeToArabic["parents"],
      color: ParentsThemeColor,
      key: "parents",
      description: "لوريم ايبسوم دولار سيت أميت...",
      id: "1",
    },
    {
      title: "عنوان",
      to: "/elderly",
      targetGroup: targetTypeToArabic["elderly"],
      color: elderlyThemeColor,
      key: "elderly",
      description: "لوريم ايبسوم دولار سيت أميت...",
      id: "2",
    },
    {
      title: "عنوان",
      to: "/youth",
      targetGroup: targetTypeToArabic["youth"],
      color: YouthThemeColor,
      key: "youth",
      description: "لوريم ايبسوم دولار سيت أميت...",
      id: "3",
    },
    {
      title: "عنوان",
      to: "/women",
      targetGroup: targetTypeToArabic["women"],
      color: WomenThemeColor,
      key: "women",
      description: "لوريم ايبسوم دولار سيت أميت...",
      id: "4",
    },
    {
      title: "عنوان",
      to: "/teachers",
      targetGroup: targetTypeToArabic["teachers"],
      color: TeachersThemeColor,
      key: "teachers",
      description: "لوريم ايبسوم دولار سيت أميت...",
      id: "5",
    },
    {
      title: "عنوان",
      to: "/kids",
      targetGroup: targetTypeToArabic["childern"], // note typo is preserved
      color: ChildrenThemeColor,
      key: "childern",
      description: "لوريم ايبسوم دولار سيت أميت...",
      id: "6",
    },
  ];

  // Prepare data for the calendar
  const getCalendarDates = () => {
    if (!eventsData) return [];

    const groupedEvents = groupEventsByTargetGroup(eventsData);

    return targetGroups.map((groupConfig) => {
      const eventsForGroup = groupedEvents[groupConfig.key] || [];

      return {
        key: groupConfig.key,
        targetGroup: groupConfig.targetGroup,
        color: groupConfig.color,
        dates: getUniqueDates(eventsForGroup),
        events: eventsForGroup,
      };
    });
  };

  // Fetch all events on mount
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await getAllEvents({});
        console.log("🚀 ~ fetchEvents ~ response:", response);
        setEventsData(response.data.events);
      } catch (err) {
        console.error("Error fetching events:", err);
      }
    };

    fetchEvents();
  }, []);

  return (
    <div className="relative mt-20 bg-slate-50 z-40 pt-8">
      <p className="text-center text-primary font-extrabold text-3xl">
        {translations.eventCalender}{" "}
      </p>
      <div className="flex mx-10 pt-10 pb-10 flex-col lg:flex-row items-center gap-8 lg:gap-10 justify-center">
        <div className="order-first lg:order-none flex flex-col items-center justify-center space-y-3">
          <Calendar dates={getCalendarDates()} events={eventsData} />
        </div>
      </div>
    </div>
  );
};

export default CalenderSec3;
