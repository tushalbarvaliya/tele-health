import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { API_STATUS } from "@/types/api.status.types";

export type TPost = {
	userId: number;
	id: number;
	title: string;
	body: string;
};

export type SinglePostsSliceState = {
	item: TPost | null;
	apiStatus: API_STATUS;
};

const initialState: SinglePostsSliceState = {
	item: null,
	apiStatus: API_STATUS.IDLE,
};

export const singlePostSlice = createSlice({
	name: "post",
	initialState,
	reducers: {
		setItem: (state, action: PayloadAction<TPost | null>) => {
			state.item = action.payload;
		},
		setApiStatus: (state, action: PayloadAction<API_STATUS>) => {
			state.apiStatus = action.payload;
		},
	},
});

export const { setItem, setApiStatus } = singlePostSlice.actions;

export default singlePostSlice.reducer;
