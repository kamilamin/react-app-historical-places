import React from "react";

function RandomSuggestion({ places, onSelect }) {
  const suggestRandom = () => {
    if (!places || places.length === 0) return;
    const randomIndex = Math.floor(Math.random() * places.length);
    onSelect(places[randomIndex]);
  };

  return (
    <button
      onClick={suggestRandom}
      className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700"
    >
      Suggest Random Historical Place
    </button>
  );
}

export default RandomSuggestion;
