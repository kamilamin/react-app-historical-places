import { configureStore } from "@reduxjs/toolkit";
import visitedPlacesReducer from "./visitedPlacesSlice";

export const store = configureStore({
  reducer: {
    visitedPlaces: visitedPlacesReducer,
  },
});
