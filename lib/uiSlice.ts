import { createSlice } from '@reduxjs/toolkit'

type UiState = {
  sidebarOpen: boolean
  theme: 'light' | 'dark'
}

const slice = createSlice({
  name: 'ui',
  initialState: { sidebarOpen: true, theme: 'light' } as UiState,
  reducers: {
    toggleSidebar(state) {
      state.sidebarOpen = !state.sidebarOpen
    },
    toggleTheme(state) {
      state.theme = state.theme === 'light' ? 'dark' : 'light'
    },
    setTheme(state, action) {
      state.theme = action.payload
    },
  },
})

export const { toggleSidebar, toggleTheme, setTheme } = slice.actions
export default slice.reducer
