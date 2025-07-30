import { createSlice } from "@reduxjs/toolkit";

interface UIState {
  isSignInModalOpen: boolean;
}

const initialState: UIState = {
  isSignInModalOpen: false,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    openSignInModal: (state) => {
      state.isSignInModalOpen = true;
    },
    closeSignInModal: (state) => {
      state.isSignInModalOpen = false;
    },
  },
});

export const { openSignInModal, closeSignInModal } = uiSlice.actions;
export default uiSlice.reducer;
