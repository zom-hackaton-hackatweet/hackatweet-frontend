import { createSlice } from '@reduxjs/toolkit';
import { act } from 'react';

const initialState = {
	value: [],
};

export const tweetsSlice = createSlice({
	name: 'tweets',
	initialState,
	reducers: {
		setTweets: (state,action) => {
			state.value = action.payload;
		},
		addTweet: (state, action) => {
			state.value.unshift(action.payload);
		},
		deleteTweet: (state, action) => {
			state.value = state.value.filter(tweet => tweet._id !== action.payload._id);
		},
		updateLikes: (state, action) => {
			const tweet = state.value.find(t => t._id === action.payload._id);
			if (tweet) tweet.likes = action.payload.likes;
		}
	},
});

export const { addTweet, setTweets, deleteTweet, updateLikes } = tweetsSlice.actions;
export default tweetsSlice.reducer;