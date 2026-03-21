import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { SearchState, Vehicle } from "../../types";

const initialState: SearchState = {
  params: null,
  results: [],
  selectedVehicle: null,
  loading: false,
  error: null,
};

const searchSlice = createSlice({
  name: "search",
  initialState,
  reducers: {
    setSelectedVehicle(state, action: PayloadAction<Vehicle | null>) {
      state.selectedVehicle = action.payload;
    },
    clearError(state) {
      state.error = null;
    },
    clearResults(state) {
      state.results = [];
      state.params = null;
    },
  }
});

export const { setSelectedVehicle, clearError, clearResults } = searchSlice.actions;
export default searchSlice.reducer;