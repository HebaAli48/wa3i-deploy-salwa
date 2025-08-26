import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isCollapsed: false,
};

const menuSlice = createSlice({
  name: "menu",
  initialState,
  reducers: {
    toggleCollapse: (state) => {
      state.isCollapsed = !state.isCollapsed;
    },
    setCollapse: (state, action) => {
      state.isCollapsed = action.payload;
    },
  },
});

export const { toggleCollapse, setCollapse } = menuSlice.actions;

export default menuSlice.reducer;
