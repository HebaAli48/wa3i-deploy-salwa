import React, { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

const Map = () => {
  // Define different icons for different statuses
  const iconUrls = {
    يعمل: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png",
    "لا يعمل":
      "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png",
    "قيد الانتظار":
      "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-orange.png",
  };

  // Function to get icon based on status
  const getStatusIcon = (status) => {
    return L.icon({
      iconUrl:
        iconUrls[status] ||
        "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png",
      shadowUrl:
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      shadowSize: [41, 41],
    });
  };

  // Define locations with statuses
  //   const locations = [
  //     { position: [30.5877, 31.502], name: "الزقازيق", status: "يعمل" },
  //     { position: [31.2156, 29.9553], name: "الإسكندرية", status: "لا يعمل" },
  //     { position: [30.0131, 31.2089], name: "الجيزة", status: "قيد الانتظار" },
  //     // Add more locations as needed
  //   ];

  const locations = [
    { name: "القاهرة", position: [30.0444, 31.2357], status: "يعمل" },
    { name: "الإسكندرية", position: [31.2001, 29.9187], status: "يعمل" },
    { name: "الإسماعيلية", position: [30.5898, 32.2653], status: "يعمل" },
    { name: "أسوان", position: [24.0889, 32.8998], status: "يعمل" },
    { name: "أسيوط", position: [27.1828, 31.1526], status: "يعمل" },
    { name: "الأقصر", position: [25.6872, 32.6396], status: "يعمل" },
    { name: "البحر الأحمر", position: [26.5851, 33.8309], status: "يعمل" },
    { name: "البحيرة", position: [30.464, 31.1842], status: "يعمل" },
    { name: "بني سويف", position: [29.0737, 31.1209], status: "لا يعمل" },
    { name: "بور سعيد", position: [31.2565, 32.2841], status: "لا يعمل" },
    { name: "جنوب سيناء", position: [29.4912, 34.8854], status: "لا يعمل" },
    { name: "الجيزة", position: [30.0131, 31.2089], status: "يعمل" },
    { name: "الدقهلية", position: [31.1344, 31.7354], status: "يعمل" },
    { name: "دمياط", position: [31.4193, 31.8133], status: "يعمل" },
    { name: "سوهاج", position: [26.5569, 31.6948], status: "يعمل" },
    { name: "السويس", position: [29.9737, 32.5263], status: "لا يعمل" },
    { name: "الشرقية", position: [30.5917, 31.5097], status: "يعمل" },
    { name: "الغربية", position: [30.8048, 30.5176], status: "يعمل" },
    { name: "الفيوم", position: [29.3084, 30.8428], status: "يعمل" },
    { name: "القليوبية", position: [30.2871, 31.156], status: "يعمل" },
    { name: "قنا", position: [25.6872, 32.6396], status: "لا يعمل" },
    { name: "كفر الشيخ", position: [31.1093, 30.9367], status: "قيد الانتظار" },
    {
      name: "شمال سيناء",
      position: [30.3955, 33.6176],
      status: "قيد الانتظار",
    },
    { name: "مطروح", position: [31.0232, 27.2136], status: "قيد الانتظار" },
    { name: "المنوفية", position: [30.5252, 31.1737], status: "قيد الانتظار" },
    { name: "المنيا", position: [28.0853, 30.7506], status: "قيد الانتظار" },
    {
      name: "الوادي الجديد",
      position: [25.2585, 30.5719],
      status: "قيد الانتظار",
    },
  ];

  // State to keep track of which statuses are selected
  const [selectedStatuses, setSelectedStatuses] = useState({
    يعمل: true,
    "لا يعمل": true,
    "قيد الانتظار": true,
  });

  // Handle change in filter selection
  const handleStatusChange = (status) => {
    setSelectedStatuses((prevStatuses) => ({
      ...prevStatuses,
      [status]: !prevStatuses[status],
    }));
  };

  // Get count of locations for each status
  const getStatusCounts = () => {
    const counts = {};
    locations.forEach((location) => {
      counts[location.status] = counts[location.status]
        ? counts[location.status] + 1
        : 1;
    });
    return counts;
  };

  // Define the bounds for Egypt
  const egyptBounds = [
    [22.0, 25.0], // South-West corner
    [31.5, 35.0], // North-East corner
  ];

  return (
    <div className=" ">
      <div className="  flex flex-col my-5">
        {/* Render checkboxes for filtering */}
        {Object.keys(iconUrls).map((status) => (
          <label
            key={status}
            style={{
              marginRight: "20px",
              color: selectedStatuses[status] ? "inherit" : "#888",
            }}
          >
            <input
              type="checkbox"
              checked={selectedStatuses[status]}
              onChange={() => handleStatusChange(status)}
            />
            <span style={{ marginLeft: "5px" }}>
              {status} ({getStatusCounts()[status] || 0})
            </span>
          </label>
        ))}
      </div>
      <div className="">
        <MapContainer
          center={[30.033, 31.233]}
          zoom={6}
          style={{ height: "100vh", width: "100%" }}
          maxBounds={egyptBounds}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
          {locations
            .filter((location) => selectedStatuses[location.status])
            .map((location, idx) => (
              <Marker
                key={idx}
                position={location.position}
                icon={getStatusIcon(location.status)}
              >
                <Popup>
                  {location.name} - {location.status}
                </Popup>
              </Marker>
            ))}
        </MapContainer>
      </div>
    </div>
  );
};

export default Map;
