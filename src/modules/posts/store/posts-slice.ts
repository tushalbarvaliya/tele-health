import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { API_STATUS } from "@/types/api.status.types";

export type TPost = {
	userId: number;
	id: number;
	title: string;
	body: string;
};

export type PostsSliceState = {
	items: TPost[];
	apiStatus: API_STATUS;
};

const initialState: PostsSliceState = {
	items: [],
	apiStatus: API_STATUS.IDLE,
};

export const postsSlice = createSlice({
	name: "posts",
	initialState,
	reducers: {
		setItems: (state, action: PayloadAction<TPost[]>) => {
			state.items = action.payload;
		},
		setApiStatus: (state, action: PayloadAction<API_STATUS>) => {
			state.apiStatus = action.payload;
		},
	},
});

export const { setItems, setApiStatus } = postsSlice.actions;

export default postsSlice.reducer;
