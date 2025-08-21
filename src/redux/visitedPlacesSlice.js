import { createSlice } from "@reduxjs/toolkit";

const visitedPlacesSlice = createSlice({
  name: "visitedPlaces",
  initialState: [],
  reducers: {
    toggleVisited: (state, action) => {
      const placeId = action.payload;
      if (state.includes(placeId)) {
        return state.filter(id => id !== placeId);
      }
      state.push(placeId);
    },
  },
});

export const { toggleVisited } = visitedPlacesSlice.actions;
export default visitedPlacesSlice.reducer;
