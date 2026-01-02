import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API = "http://localhost:5000/api/notes";

export const fetchNotes = createAsyncThunk(
  "notes/fetch",
  async (_, thunkAPI) => {
    const token = thunkAPI.getState().auth.user.token;
    const res = await axios.get(API, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
  }
);

const notesSlice = createSlice({
  name: "notes",
  initialState: {
    notes: [],
    isLoading: false,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchNotes.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchNotes.fulfilled, (state, action) => {
        state.isLoading = false;
        state.notes = action.payload;
      });
  },
});

export default notesSlice.reducer;
