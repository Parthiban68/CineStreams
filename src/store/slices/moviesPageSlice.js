import { createSlice } from "@reduxjs/toolkit";

const moviesPageSlice = createSlice({
  name: "moviesPage",
  initialState: {
    hero: null,
    sections: null,
    genreTiles: [],
    loading: false,
    error: null,
  },
  reducers: {
    fetchMoviesPageStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchMoviesPageSuccess: (state, action) => {
      state.hero = action.payload.hero;
      state.sections = action.payload.sections;
      state.genreTiles = action.payload.genreTiles;
      state.loading = false;
      state.error = null;
    },
    fetchMoviesPageFailure: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
  },
});

export const {
  fetchMoviesPageStart,
  fetchMoviesPageSuccess,
  fetchMoviesPageFailure,
} = moviesPageSlice.actions;

export default moviesPageSlice.reducer;
