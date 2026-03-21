import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { vehicleService } from "../../services/vehicleService";
import { SearchParams, SearchState, Vehicle } from "../../types";

const initialState: SearchState = {
  params: null,
  results: [],
  selectedVehicle: null,
  loading: false,
  error: null,
};

export const searchVehicles = createAsyncThunk(
  "search/searchVehicles",
  async (params: SearchParams, { rejectWithValue }) => {
    try {
      const results = await vehicleService.searchVehicles(params);
      return { params, results };
    } catch {
      return rejectWithValue("Error al buscar vehículos. Intenta de nuevo.");
    }
  }
);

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
  },
  extraReducers: (builder) => {
    builder
      .addCase(searchVehicles.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchVehicles.fulfilled, (state, action) => {
        state.loading = false;
        state.results = action.payload.results;
        state.params = action.payload.params;
      })
      .addCase(searchVehicles.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
  }
});

export const { setSelectedVehicle, clearError, clearResults } = searchSlice.actions;
export default searchSlice.reducer;