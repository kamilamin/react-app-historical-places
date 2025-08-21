import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { mapHelper } from "../../utils/mapHelper";

function PlaceDetails() {
  const { id } = useParams();
  const [place, setPlace] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchPlaceDetails() {
      try {
        const maps = await mapHelper();
        const service = new maps.places.PlacesService(
          document.createElement("div")
        );
        service.getDetails({ placeId: id }, (result, status) => {
          if (status === maps.places.PlacesServiceStatus.OK) {
            setPlace(result);
          } else {
            setError("Failed to fetch place details");
          }
        });
      } catch (err) {
        setError("Error loading Google Maps: " + err.message);
      }
    }
    fetchPlaceDetails();
  }, [id]);

  if (error) return <p className="text-red-500">{error}</p>;
  if (!place) return <p>Loading place details...</p>;

  return (
    <div>
      <Link to="/" className="text-blue-500 underline">&larr; Back to Map</Link>
      <h2 className="text-2xl font-bold mt-4">{place.name}</h2>
      <p>{place.formatted_address}</p>
      {place.photos?.[0] && (
        <img
          src={place.photos[0].getUrl({ maxWidth: 600 })}
          alt={place.name}
          className="mt-3 rounded-lg"
        />
      )}
      <p className="mt-2">{place.editorial_summary?.overview || "No description available."}</p>
    </div>
  );
}

export default PlaceDetails;
