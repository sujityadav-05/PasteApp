import { createSlice } from '@reduxjs/toolkit'
import toast from 'react-hot-toast';

let storedPastes = [];

try {
  const data = localStorage.getItem('pastes');
  storedPastes = data ? JSON.parse(data) : [];
} catch (e) {
  console.error('Corrupted pastes in localStorage. Resetting…');
  localStorage.removeItem('pastes');
}

export const pasteSlice = createSlice({
  name: 'paste',
  initialState: {
    pastes: storedPastes
  },
  reducers: {
    addToPastes: (state, action) => {
      state.pastes.push(action.payload);
      localStorage.setItem('pastes', JSON.stringify(state.pastes));
      toast.success('Paste created successfully!');
    },
    updateToPastes: (state, action) => {
      const index = state.pastes.findIndex(p => p._id === action.payload._id);
      if (index >= 0) {
        state.pastes[index] = action.payload;
        localStorage.setItem('pastes', JSON.stringify(state.pastes));
        toast.success('Paste updated successfully!');
      }
    },
    resetAllPastes: (state) => {
      state.pastes = [];
      localStorage.removeItem('pastes');
      toast.success('All pastes have been reset!');
    },
    removeFromPastes: (state, action) => {
      const index = state.pastes.findIndex(p => p._id === action.payload);
      if (index >= 0) {
        state.pastes.splice(index, 1);
        localStorage.setItem('pastes', JSON.stringify(state.pastes));
        toast.success('Paste removed successfully!');
      }
    }
  }
});

export const { addToPastes, updateToPastes, resetAllPastes, removeFromPastes } =
  pasteSlice.actions;

export default pasteSlice.reducer;
