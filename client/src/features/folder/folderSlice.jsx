import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
const API = "http://localhost:5000/api/folders";
export const fetchFolders = createAsyncThunk(
  "folders/fetch",
  async (_, thunkAPI) => {
    const token = thunkAPI.getState().auth.user.token;
    const res = await axios.get(API, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
  }
);
export const createFolder = createAsyncThunk(
  "folders/create",
  async (name, thunkAPI) => {
    const token = thunkAPI.getState().auth.user.token;
    const res = await axios.post(API, {name},{
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
  }
);



const folderSlice = createSlice({
  name:"folders",
  initialState:{
    folders:[],
     isLoading: false,
  },
  extraReducers:(builder)=>{
builder
.addCase(fetchFolders.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchFolders.fulfilled, (state, action) => {
        state.folders = action.payload;
        state.isLoading = false;
      })
      // create folder
      .addCase(createFolder.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(createFolder.fulfilled, (state, action) => {
        state.folders.push(action.payload);
        state.isLoading = false;
      });

  }
  
})
export default folderSlice.reducer;
