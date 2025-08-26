// authSlice.js
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { editUserInfo } from "../../apis/userApi"; // Make sure to import your API function
import { useContext } from "react";
import { userContext } from "../../utils/ContextApis";

const initialState = {
  token: localStorage.getItem("token") || undefined,
  isLogged: false,
  user: {},
  loading: false,
  error: null,
};

export const updateUserData = createAsyncThunk(
  "auth/updateUser",
  async ({ id, updatedData }, { rejectWithValue }) => {
    try {
      const response = await editUserInfo(id, updatedData); // Added await here
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      state.token = action.payload.token;
      state.user = action.payload.user;
      state.role = action.payload.user.roleId.type;
      state.isLogged = true;
      localStorage.setItem("token", action.payload.token);
      localStorage.setItem("role", action.payload.user.roleId.type);
      localStorage.setItem("userId", action.payload.user.id);
      // localStorage.setItem("user", JSON.stringify(action.payload.user));
      // console.log("🚀 ~ action.payload.user:", action.payload.user);
    },
    // Add this new reducer
    updateUserState: (state, action) => {
      state.user = { ...state.user, ...action.payload };
      // If you need to update specific localStorage items:
      if (action.payload.roleId?.type) {
        localStorage.setItem("role", action.payload.roleId.type);
      }
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(logout.fulfilled, (state) => {
        state.token = "";
        state.user = {};
        state.isLogged = false;
      })
      .addCase(updateUserData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateUserData.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.updatedUser;
      })
      .addCase(updateUserData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to update user";
      });
  },
});

export const logout = createAsyncThunk(
  "auth/logout",
  async function (_, { dispatch }) {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("userId");
    // localStorage.removeItem("user");
  }
);

// Export all action creators including the new updateUserState
export const { login, updateUserState, setLoading, clearError } =
  authSlice.actions;
export default authSlice.reducer;
