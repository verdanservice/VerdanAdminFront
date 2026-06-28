import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isCollapsed: false,
  openSubmenus: {}, // Keeps track of open state of submenu keys like: 'global-master', 'customers'
};

const sidebarSlice = createSlice({
  name: 'sidebar',
  initialState,
  reducers: {
    toggleSidebar: (state) => {
      state.isCollapsed = !state.isCollapsed;
    },
    setSidebarCollapsed: (state, action) => {
      state.isCollapsed = action.payload;
    },
    toggleSubmenu: (state, action) => {
      const key = action.payload;
      state.openSubmenus[key] = !state.openSubmenus[key];
    },
    closeAllSubmenus: (state) => {
      state.openSubmenus = {};
    }
  }
});

export const { toggleSidebar, setSidebarCollapsed, toggleSubmenu, closeAllSubmenus } = sidebarSlice.actions;
export default sidebarSlice.reducer;
