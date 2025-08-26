import React, { useEffect } from "react";
import Modal from "react-modal";
import { baseUrl } from "../../utils/localization";
import {
  eventCategoryValues,
  targetTypeToArabic,
  translations,
} from "../../utils/localization";
import { formatAllDate } from "../../utils/DateFormate";

// Status colors for both status display and buttons
const statusColors = {
  soon: "bg-blue-100 text-blue-800",
  registering: "bg-green-100 text-green-800",
  upcoming: "bg-purple-100 text-purple-800",
  "on going": "bg-yellow-100 text-yellow-800",
  finished: "bg-gray-100 text-gray-800",
};

const statusButtons = {
  soon: {
    text: translations.registerSoon,
    class: "bg-blue-500 hover:bg-blue-600 text-white",
  },
  registering: {
    text: translations.registerNow,
    class: "bg-green-500 hover:bg-green-600 text-white",
  },
  upcoming: {
    text: translations.upcomingEvent,
    class: "bg-purple-500 hover:bg-purple-600 text-white",
  },
  "on going": {
    text: translations.onGoingEvent,
    class: "bg-yellow-500 hover:bg-yellow-600 text-white",
  },
  finished: {
    text: translations.finishedEvent,
    class: "bg-gray-500 hover:bg-gray-600 text-white",
  },
};

const statusDisplayText = {
  soon: translations.registerSoon,
  registering: translations.registering,
  upcoming: translations.upcomingEvent,
  "on going": translations.onGoingEvent,
  finished: translations.finished,
};

Modal.setAppElement("#root");

const EventModal = ({ isOpen, onClose, date, events }) => {
  useEffect(() => {
    // console.log("Events data:", date, events);
  }, [date, events]);

  // Group events by ID
  const groupedEvents = events.reduce((acc, event) => {
    const id = event._id || event.id;
    if (!acc[id]) {
      acc[id] = {
        ...event,
        targetGroups:
          event.targetGroups ||
          (event.targetGroup
            ? [
                {
                  type: event.targetGroup,
                  color: event.color,
                },
              ]
            : []),
      };
    } else if (event.targetGroup) {
      acc[id].targetGroups.push({
        type: event.targetGroup,
        color: event.color,
      });
    }
    return acc;
  }, {});

  const uniqueEvents = Object.values(groupedEvents);

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      contentLabel={translations.eventsInDate}
      className="w-[80vw] mx-auto mt-10 mb-10 p-0 bg-white rounded-xl shadow-xl outline-none max-h-[90vh] overflow-y-auto"
      overlayClassName="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
    >
      <div>
        <div className="sticky top-0 bg-white p-4 border-b flex justify-between items-center">
          <h3 className="text-2xl font-bold text-primary">
            {translations.eventsInDate} {date}
          </h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-3xl p-2"
            aria-label={translations.close}
          >
            &times;
          </button>
        </div>

        <div className="space-y-4 p-4">
          {uniqueEvents.map((event, index) => (
            <div
              key={index}
              className="rounded-lg border border-gray-200 overflow-hidden"
            >
              <div className="p-4">
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <h4 className="font-bold text-xl text-gray-900 mb-2">
                      {event.title}
                    </h4>
                    <div
                      className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium mb-3 ${
                        statusColors[event.status] || statusColors.finished
                      }`}
                    >
                      {statusDisplayText[event.status] ||
                        translations.undefined}
                    </div>
                  </div>
                  {event.targetGroups?.length > 0 && (
                    <div className="flex gap-2 flex-wrap justify-end">
                      {event.targetGroups.map((tg, i) => (
                        <span
                          key={i}
                          className="inline-block rounded-full px-3 py-1 text-xs font-semibold text-white"
                          style={{ backgroundColor: tg.color || "#6b7280" }}
                        >
                          {targetTypeToArabic[tg.type] || tg.type}

                          {/* {tg.type} */}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {event.coverImage && (
                  <div className="my-4">
                    <img
                      src={`${baseUrl}/${event.coverImage}`}
                      alt={event.title}
                      className="w-full h-auto object-contain rounded-md"
                      loading="lazy"
                    />
                  </div>
                )}

                <div className="grid grid-cols-1  gap-4 my-4">
                  <div className="space-y-2">
                    {/* description */}
                    <div className="flex items-start">
                      <span className="text-sm font-semibold text-gray-900 ">
                        {translations.description}:
                      </span>
                      <span className="text-sm text-gray-600">
                        {event.description || translations.undefined}
                      </span>
                    </div>
                    {/* category */}
                    <div className="flex items-start">
                      <span className="text-sm font-semibold text-gray-900 ">
                        {translations.eventCategory} :
                      </span>
                      <span className="text-sm text-gray-600 font-semibold">
                        {/* {event.category || translations.undefined} */}

                        {eventCategoryValues[event.category] ||
                          translations.undefined}
                      </span>
                    </div>
                  </div>
                </div>
                {/* dates */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
                  {/* register start date */}
                  <div className="grid grid-cols-5 items-center">
                    <span className="text-sm font-semibold text-gray-900 col-span-2">
                      {translations.registerStartDate} :
                    </span>
                    <span className="text-sm text-gray-600 col-span-3">
                      {formatAllDate(event.registerStart_at)}
                    </span>
                  </div>
                  {/* register end date */}

                  <div className="grid grid-cols-5 items-center">
                    <span className="text-sm font-semibold text-gray-900 col-span-2">
                      {translations.registerEndDate} :
                    </span>
                    <span className="text-sm text-gray-600 col-span-3">
                      {formatAllDate(event.registerEnd_at)}
                    </span>
                  </div>
                  {/* start date */}
                  <div className="grid grid-cols-5 items-center">
                    <span className="text-sm font-semibold text-gray-900 col-span-2">
                      {translations.eventStartDate} :
                    </span>
                    <span className="text-sm text-gray-600 col-span-3">
                      {formatAllDate(event.eventStart_at)}
                    </span>
                  </div>
                  {/*  end date */}

                  <div className="grid grid-cols-5 items-center">
                    <span className="text-sm font-semibold text-gray-900 col-span-2">
                      {translations.eventEndDate} :
                    </span>
                    <span className="text-sm text-gray-600 col-span-3">
                      {formatAllDate(event.eventEnd_at)}
                    </span>
                  </div>
                </div>

                <div className="flex justify-start mt-4">
                  <button
                    className={`px-5 py-2 rounded-lg font-medium transition-colors shadow-sm ${
                      statusButtons[event.status]?.class ||
                      statusButtons.finished.class
                    }`}
                  >
                    {statusButtons[event.status]?.text ||
                      statusButtons.finished.text}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Modal>
  );
};

export default EventModal;
