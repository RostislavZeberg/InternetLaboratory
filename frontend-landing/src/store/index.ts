import { configureStore, createSlice } from "@reduxjs/toolkit";

const appSlice = createSlice({
  name: "app",
  initialState: { theme: "dark" },
  reducers: {},
});

export const store = configureStore({
  reducer: {
    app: appSlice.reducer,  
  },
  devTools: process.env.NODE_ENV !== "production",
});