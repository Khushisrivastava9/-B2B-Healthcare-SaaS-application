import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UIState {
  viewMode: 'grid' | 'list';
  sidebarOpen: boolean;
  notification: {
    message: string;
    type: 'success' | 'error' | 'info';
  } | null;
  isModalOpen: boolean;
  modalType: string | null;
}

const initialState: UIState = {
  viewMode: 'grid',
  sidebarOpen: true,
  notification: null,
  isModalOpen: false,
  modalType: null,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setViewMode: (state, action: PayloadAction<'grid' | 'list'>) => {
      state.viewMode = action.payload;
    },
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setSidebarOpen: (state, action: PayloadAction<boolean>) => {
      state.sidebarOpen = action.payload;
    },
    setNotification: (
      state,
      action: PayloadAction<{
        message: string;
        type: 'success' | 'error' | 'info';
      } | null>
    ) => {
      state.notification = action.payload;
    },
    openModal: (state, action: PayloadAction<string>) => {
      state.isModalOpen = true;
      state.modalType = action.payload;
    },
    closeModal: (state) => {
      state.isModalOpen = false;
      state.modalType = null;
    },
  },
});

export const {
  setViewMode,
  toggleSidebar,
  setSidebarOpen,
  setNotification,
  openModal,
  closeModal,
} = uiSlice.actions;
export default uiSlice.reducer;
