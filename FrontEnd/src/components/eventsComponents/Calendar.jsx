// src/components/Calendar.jsx
import React, { useState } from "react";
import { PrevArrow, NextArrow } from "../UI/PaginationArrows";
import MultiColorDot from "./MultiColorDot";
import EventModal from "./EventModal";
import { SVGIcon } from "./SVGIcon";
import { translations } from "../../utils/localization";

const Calendar = ({ dates, events }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [modalDate, setModalDate] = useState(null);
  const [modalEvents, setModalEvents] = useState([]);
  const today = new Date();

  const daysInMonth = (date) =>
    new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();

  const firstDayOfMonth = (date) =>
    new Date(date.getFullYear(), date.getMonth(), 1).getDay();

  const formatDate = (date) => {
    return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
  };

  const handleDateClick = (day) => {
    const clickedDate = new Date(
      selectedDate.getFullYear(),
      selectedDate.getMonth(),
      day
    );
    setSelectedDate(clickedDate);
    const dateStr = formatDate(clickedDate);
    // console.log("skldnsklnm", events);
    // console.log("dateStr", dateStr);

    // Get all events across all target groups for this date
    const eventsOnDate = events.filter((event) => {
      const eventDate = new Date(event.eventStart_at);
      const eventDateStr = `${eventDate.getFullYear()}-${
        eventDate.getMonth() + 1
      }-${eventDate.getDate()}`;
      return eventDateStr === dateStr;
    });

    // console.log("🚀 ~ handleDateClick ~ eventsOnDate:", eventsOnDate);
    if (eventsOnDate.length > 0) {
      setModalDate(formatDate(clickedDate));
      setModalEvents(eventsOnDate);
    }
  };

  const handlePrevMonth = () => {
    setSelectedDate(
      new Date(selectedDate.setMonth(selectedDate.getMonth() - 1))
    );
  };

  const handleNextMonth = () => {
    setSelectedDate(
      new Date(selectedDate.setMonth(selectedDate.getMonth() + 1))
    );
  };

  const renderHeader = () => (
    <div className="header flex justify-start items-center p-2">
      <div className="text-[#666666] grid grid-cols-6 justify-items-center items-center font-bold text-[35px] leading-[41px] border-b-2 border-slate-200 w-full pb-4">
        <PrevArrow handlePrev={handlePrevMonth} color="#666666" />
        <div className="flex justify-center items-center gap-2 col-span-4">
          <span>{selectedDate.toLocaleString("ar-EG", { month: "long" })}</span>
          <span>{selectedDate.getFullYear()}</span>
        </div>
        <NextArrow handleNext={handleNextMonth} color="#666666" />
      </div>
    </div>
  );

  const renderDay = (day) => {
    const dateStr = `${selectedDate.getFullYear()}-${
      selectedDate.getMonth() + 1
    }-${day}`;

    // Get all events across all target groups for this date
    const eventsForDate = dates.flatMap((dateInfo) =>
      dateInfo.events.filter((event) => event.dateKey === dateStr)
    );

    // Get unique colors for this date based on event target groups
    const colors = [
      ...new Set(
        eventsForDate.map((event) => {
          const dateInfo = dates.find((d) => d.key === event.targetGroupKey);
          return dateInfo ? dateInfo.color : "#ccc";
        })
      ),
    ];

    const isToday =
      today.getDate() === day &&
      today.getMonth() === selectedDate.getMonth() &&
      today.getFullYear() === selectedDate.getFullYear();

    return (
      <div
        key={day}
        className={`calendar-day relative flex items-center justify-center p-2  ${
          eventsForDate.length > 0 ? "cursor-pointer" : "cursor-default"
        } ${
          isToday
            ? "border-2 border-gray-600 rounded-full hover:bg-slate-100 hover:scale-105 font-semibold w-7 h-7 m-auto"
            : ""
        }`}
        onClick={() => handleDateClick(day)}
      >
        {eventsForDate.length > 0 && (
          <div className="absolute -z-20 flex items-center justify-center  ">
            <SVGIcon colors={colors} />
            {/* <MultiColorDot colors={colors} /> */}
          </div>
        )}
        <span
          className={`${
            eventsForDate.length > 0 ? "text-white font-semibold" : ""
          }`}
        >
          {day}
        </span>
      </div>
    );
  };

  const renderCalendarDays = () => {
    const totalDays = daysInMonth(selectedDate);
    const startingDay = firstDayOfMonth(selectedDate);
    return (
      <div className="days grid grid-cols-7 gap-y-3 gap-x-8 p-2">
        {translations.days.map((day, index) => (
          <div
            key={index}
            className="day-header text-center text-[#666666] font-bold text-[10px] md:text-[15px]"
          >
            <span className="block">{day}</span>
          </div>
        ))}
        {Array.from({ length: startingDay }).map((_, index) => (
          <div key={`empty-${index}`} className="empty-day"></div>
        ))}
        {Array.from({ length: totalDays }, (_, i) => i + 1).map(renderDay)}
      </div>
    );
  };

  return (
    <>
      <div className="calendar w-auto h-[425px] py-2 rounded-[35px] outline outline-4 outline-secondary px-4">
        {renderHeader()}
        {renderCalendarDays()}
        <EventModal
          isOpen={!!modalDate}
          onClose={() => {
            setModalDate(null);
            setModalEvents([]);
          }}
          date={modalDate}
          events={modalEvents}
        />
      </div>

      {/* Legend: Target Group Tags */}
      <div className="flex flex-wrap gap-4 justify-center mt-4">
        {[...new Map(dates.map((item) => [item.targetGroup, item])).values()]
          .sort((a, b) => a.targetGroup.localeCompare(b.targetGroup, "ar"))
          .map((item, index) => (
            <span
              key={index}
              className="text-white text-sm font-bold px-4 py-1 rounded-full"
              style={{ backgroundColor: item.color }}
            >
              {item.targetGroup}
            </span>
          ))}
      </div>
    </>
  );
};

export default Calendar;
