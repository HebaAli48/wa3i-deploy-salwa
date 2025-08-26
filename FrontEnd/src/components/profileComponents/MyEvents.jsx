import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { userContext } from "../../utils/ContextApis";
import { targetTypeToArabic, translations } from "../../utils/localization";
import { format } from "date-fns";
import { getAssetUrl } from "../../utils/CommonFunctions";
import { getAllRegisterUsersInCertainEvent } from "../../apis/eventApi";
import Loading from "../UI/Loading";
import { setLoading } from "../../store/slices/loadingSlice";
import { useSelector } from "react-redux";
import ActivitiesPopUp from "../LatestNewsPopUp";
import { formatAllDate, formatDateOnly } from "../../utils/DateFormate";
import { Calender, MapFlag } from "../../utils/Icons";

const MyEvents = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [events, setEvents] = useState([]);
  const isLoading = useSelector((state) => state.loading.isLoading);
  const { user } = useContext(userContext);
  const [isPopupOpen, setPopupOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null); // Add this state

  const openPopup = (event) => {
    setSelectedEvent(event);
    setPopupOpen(true);
  };

  const closePopup = () => {
    setPopupOpen(false);
  };

  const handleViewAllEvents = () => {
    navigate("/events");
  };

  const fetchUserEvents = async () => {
    try {
      setLoading(true);
      const response = await getAllRegisterUsersInCertainEvent(id || user?._id);
      setEvents(response.data?.events || []);
    } catch (error) {
      console.error("Error fetching user events:", error);
      setEvents([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserEvents();
  }, [id, user?._id]);

  const getStatusInfo = (status) => {
    const statusMap = {
      soon: {
        color: "bg-blue-100 text-blue-800",
        text: "soon",
        icon: "⏳",
      },
      registering: {
        color: "bg-green-100 text-green-800",
        text: "registering",
        icon: "📝",
      },
      upcoming: {
        color: "bg-gray-100 text-gray-800",
        text: "upcoming",
        icon: "✅",
      },
      "on going": {
        color: "bg-yellow-100 text-yellow-800",
        text: "on going",
        icon: "🔒",
      },
      finished: {
        color: "bg-purple-100 text-purple-800",
        text: "finished",
        icon: "✅",
      },
    };

    return (
      statusMap[status] || {
        color: "bg-gray-100 text-gray-800",
        text: translations.unknownStatus || "Unknown",
        icon: "❓",
      }
    );
  };

  if (isLoading) {
    return <Loading />;
  }

  return (
    <>
      <div className="flex flex-col sm:flex-row justify-center items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
            {translations.myEvents}
          </h1>
        </div>
      </div>

      <div className=" mx-auto px-4 pt-8 flex flex-col justify-between items-center">
        {events.length === 0 ? (
          <div> {translations.noEventsFound} </div>
        ) : (
          <div className="flex flex-col justify-between ">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.map((event) => {
                const statusInfo = getStatusInfo(event.status);
                const mainImage = event.eventImages?.[0] || "";

                return (
                  <div
                    key={event._id}
                    className="bg-white pb-3  dark:bg-gray-800 rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 
                          cursor-pointer border border-gray-100 dark:border-gray-700 group"
                  >
                    <div
                      className="relative h-48 overflow-hidden"
                      onClick={() => navigate(`/events/${event._id}`)}
                    >
                      <img
                        src={getAssetUrl(mainImage)}
                        alt={event.title}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                      {/* <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div> */}
                      <span
                        className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold ${statusInfo.color} flex items-center gap-1`}
                      >
                        <span className="text-xs">{statusInfo.icon}</span>
                        {statusInfo.text}
                      </span>
                    </div>

                    <div className="p-5">
                      <div
                        className="flex justify-between items-start mb-3"
                        onClick={() => navigate(`/events/${event._id}`)}
                      >
                        <h3 className="text-xl font-bold text-gray-800 dark:text-white line-clamp-1">
                          {event.title}
                        </h3>
                      </div>
                      <p
                        className="text-gray-600 dark:text-gray-300 line-clamp-2 mb-4 min-h-[3rem]"
                        onClick={() => navigate(`/events/${event._id}`)}
                      >
                        {event.description}
                      </p>

                      {event.targetGroups?.length > 0 && (
                        <div
                          className="flex flex-wrap gap-2 mb-4"
                          onClick={() => navigate(`/events/${event._id}`)}
                        >
                          {event.targetGroups.map((group) => (
                            <span
                              key={group._id}
                              className="px-2.5 py-1 text-xs rounded-full text-white font-medium"
                              style={{
                                backgroundColor: group.color || "#095EB2",
                              }}
                            >
                              {targetTypeToArabic[group.type]}
                            </span>
                          ))}
                        </div>
                      )}

                      <div
                        className="space-y-3 text-sm text-gray-600 dark:text-gray-300"
                        onClick={() => navigate(`/events/${event._id}`)}
                      >
                        <div className="flex items-start gap-1">
                          {Calender}

                          <span className="truncate">
                            {formatAllDate(event.eventStart_at)}
                          </span>
                        </div>
                        <div className="flex items-start gap-1">
                          {MapFlag}
                          <span className="truncate">{event.eventAddress}</span>
                        </div>
                      </div>
                    </div>
                    <div className="px-5">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openPopup(event);
                        }}
                        className="mt-4 w-full py-2 text-sm font-medium text-primary hover:text-blue-700 
                    rounded-lg border border-primary hover:border-blue-700 hover:scale-105 transition-colors duration-300"
                      >
                        {translations.viewDetails || "View Details"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="flex justify-center p-10">
              <button
                onClick={handleViewAllEvents}
                className="px-6 py-2.5  rounded-lg transition-all duration-300 
                     shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50
                     flex items-center gap-2"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
                    clipRule="evenodd"
                  />
                </svg>
                {translations.viewAllEvents || "View All Events"}
              </button>
            </div>
            {isPopupOpen && (
              <ActivitiesPopUp
                onClose={closePopup}
                onOpen={isPopupOpen}
                event={selectedEvent}
              />
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default MyEvents;
