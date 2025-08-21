import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { toggleVisited } from "../../redux/visitedPlacesSlice";
import { mapHelper } from "../../utils/mapHelper";
import RandomSuggestion from "../randomSuggestions";

function MapView() {
  const mapRef = useRef(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const visitedPlaces = useSelector(state => state.visitedPlaces);
  const [map, setMap] = useState(null);
  const [places, setPlaces] = useState([]);
  const [markers, setMarkers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const maps = await mapHelper();
          const { latitude, longitude } = position.coords;

          const mapInstance = new maps.Map(mapRef.current, {
            center: { lat: latitude, lng: longitude },
            zoom: 14,
          });

          new maps.Marker({
            position: { lat: latitude, lng: longitude },
            map: mapInstance,
            title: "You are here",
            icon: {
              url: "http://maps.google.com/mapfiles/ms/icons/blue-dot.png",
            },
          });

          setMap(mapInstance);
        } catch (err) {
          setError("Failed to load Google Maps: " + err.message);
        }
      },
      (err) => {
        setError("Unable to fetch location: " + err.message);
      }
    );
  }, []);

  useEffect(() => {
    if (!map) return;
    const maps = window.google.maps;

    const handleMapClick = (event) => {
      const clickedLocation = event.latLng;

      const service = new maps.places.PlacesService(map);
      const request = {
        location: clickedLocation,
        radius: 5000,
        keyword: "historical landmark",
      };

      service.nearbySearch(request, (results, status) => {
        if (status === maps.places.PlacesServiceStatus.OK) {
          markers.forEach(marker => marker.setMap(null));

          const newMarkers = results.map(place => {
            const marker = new maps.Marker({
              position: place.geometry.location,
              map,
              title: place.name,
            });

            const infoWindow = new maps.InfoWindow({
              content: `
                <div>
                  <strong>${place.name}</strong><br>
                  ${place.vicinity || ""}<br>
                  <button id="visit-${place.place_id}">
                    ${visitedPlaces.includes(place.place_id) ? "Unmark Visited" : "Mark as Visited"}
                  </button>
                  <br/>
                  <a href="/place/${place.place_id}" target="_self">
                    View Details
                  </a>
                </div>`,
            });

            marker.addListener("click", () => {
              infoWindow.open(map, marker);

              setTimeout(() => {
                const btn = document.getElementById(`visit-${place.place_id}`);
                if (btn) {
                  btn.onclick = () => dispatch(toggleVisited(place.place_id));
                }
              }, 200);
            });

            return marker;
          });

          setMarkers(newMarkers);
          setPlaces(results);
        }
      });
    };

    map.addListener("click", handleMapClick);
    return () => maps.event.clearListeners(map, "click");
  }, [map, markers, visitedPlaces, dispatch]);

  const handleRandomSelect = (place) => {
    if (map && place?.geometry?.location) {
      map.setCenter(place.geometry.location);
      map.setZoom(16);
      navigate(`/place/${place.place_id}`);
    }
  };

  return (
    <div>
      {error && <p className="text-red-500">{error}</p>}
      <div className="mb-4">
        <RandomSuggestion places={places} onSelect={handleRandomSelect} />
      </div>
      <div
        ref={mapRef}
        style={{ width: "100%", height: "500px", borderRadius: "8px" }}
      />
    </div>
  );
}

export default MapView;
