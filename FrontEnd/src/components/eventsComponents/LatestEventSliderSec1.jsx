import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import YouthSliderCard from "../YouthSliderCard";
import ActivitiesPopUp from "../LatestNewsPopUp";
import ArrowCarousel from "../UI/ArrowCarousel";
import { getAllEventsAccordingToStatus } from "../../apis/eventApi";
import { baseUrl } from "../../utils/localization";
import { setLoading } from "../../store/slices/loadingSlice";
import Loading from "../UI/Loading";
import { formatDateOnly } from "../../utils/DateFormate";
import defaultImage from "../../assets/images/deafult.png";
import NotFoundData from "../UI/NotFoundData";

const LatestEventSliderSec1 = () => {
  const dispatch = useDispatch();
  const isLoading = useSelector((state) => state.loading.isLoading);

  const [isPopupOpen, setPopupOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [finishedEvents, setFinishedEvents] = useState([]);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        dispatch(setLoading(true));
        const response = await getAllEventsAccordingToStatus({
          statuses: ["finished"],
        });
        setFinishedEvents(response.data.events);
      } catch (err) {
        console.error("Error fetching events:", err);
      } finally {
        dispatch(setLoading(false));
      }
    };

    fetchEvents();
  }, [dispatch]);

  const openPopup = (event) => {
    setSelectedEvent(event);
    setPopupOpen(true);
  };

  const closePopup = () => {
    setPopupOpen(false);
    setSelectedEvent(null);
  };

  if (isLoading) return <Loading />;

  return (
    <div className="mx-auto w-[90vw] overflow-hidden">
      {finishedEvents.length > 0 ? (
        <div className="flex flex-col items-center justify-center gap-y-3 mb-10 md:mx-[15%]">
          <ArrowCarousel
            width="w-full lg:w-[800px]"
            ArrowColor="#095EB2"
            ShowArrow={finishedEvents.length > 1} // Only show arrows if multiple items
            items={finishedEvents.map((event) => (
              <YouthSliderCard
                key={event._id}
                onClick={() => openPopup(event)}
                smallBgColor="bg-secondary"
                title={event.title || "No Title Available"}
                bgcolor="bg-primary"
                color2="text-white"
                date={
                  event.eventEnd_at
                    ? formatDateOnly(event.eventEnd_at)
                    : "Date not specified"
                }
                image={
                  event.coverImage
                    ? `${baseUrl}/${event.coverImage}`
                    : defaultImage
                }
                text={event.description || "No description available"}
              />
            ))}
          />

          {isPopupOpen && selectedEvent && (
            <ActivitiesPopUp
              onClose={closePopup}
              onOpen={isPopupOpen}
              event={selectedEvent}
            />
          )}
        </div>
      ) : (
        <div className="flex justify-center items-center min-h-[200px]">
          <NotFoundData data="فعاليات" />
        </div>
      )}
    </div>
  );
};

export default LatestEventSliderSec1;
