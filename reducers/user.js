import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  value: { token: null, username: null, firstname: null,
    hashtagId: '',
    hashtagIdLen: 24, //const value, should not be changed
  },
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    login: (state, action) => {
      state.value.token = action.payload.token;
      state.value.firstname = action.payload.firstname
      state.value.username = action.payload.username;
    },
    logout: (state) => {
      state.value.token = null;
      state.value.username = null;
      state.value.firstname = null;
      state.value.hashtagId = '';
    },
    addHashtagId: (state, action) => {
      state.value.hashtagId = action.payload.hashtagId;
    },
    rmHashtagId: (state) => {
      state.value.hashtagId = '';
    },
  },
});

export const { login, logout, addHashtagId, rmHashtagId } = userSlice.actions;
export default userSlice.reducer;
