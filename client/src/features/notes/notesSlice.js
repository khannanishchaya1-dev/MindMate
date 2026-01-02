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


export const createNote = createAsyncThunk(
  "notes/create",
  async (noteData, thunkAPI) => {
    const token = thunkAPI.getState().auth.user.token;

    const res = await axios.post(API, noteData, {
      headers: { Authorization: `Bearer ${token}` },
    });

    return res.data;
  }
);

export const updateNote = createAsyncThunk(
  "notes/update",
  async ({ id, noteData }, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.user.token;

      const res = await axios.put(`${API}/${id}`, noteData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Update failed"
      );
    }
  }
);
export const searchNotes = createAsyncThunk(
  "notes/search",
  async (query, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.user.token;

      const res = await axios.get(
        `${API}/search?q=${query}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Search failed"
      );
    }
  }
);


export const deleteNote = createAsyncThunk(
  "notes/delete",
  async(id,thunkAPI)=>{
    try{
    const token = thunkAPI.getState().auth.user.token;
    const res  = await axios.delete(`${API}/${id}`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
      
    )
    return id;
  }catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Delete failed"
      );
    }
}
  
)
const notesSlice = createSlice({
  name: "notes",
  initialState: {
    notes: [],
    searchResults:[],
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
    })
    .addCase(createNote.fulfilled, (state, action) => {
      state.notes.unshift(action.payload);
    })
    .addCase(updateNote.fulfilled, (state, action) => {
      const index = state.notes.findIndex(
        (n) => n._id === action.payload._id
      );
      if (index !== -1) {
        state.notes[index] = action.payload;
      }
    })
    .addCase(deleteNote.fulfilled, (state, action) => {
  state.notes = state.notes.filter(
    (note) => note._id !== action.payload
  );
})
.addCase(searchNotes.pending, (state) => {
  state.isLoading = true;
})
.addCase(searchNotes.fulfilled, (state, action) => {
  state.isLoading = false;
  state.searchResults = action.payload;
})
.addCase(searchNotes.rejected, (state) => {
  state.isLoading = false;
});




  },
});

export default notesSlice.reducer;
