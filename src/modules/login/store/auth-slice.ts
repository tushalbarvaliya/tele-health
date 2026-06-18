import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { API_STATUS } from "@/types/api.status.types";

export type AuthSliceState = {
	token: string | null;
	authApiStatus: API_STATUS;
};

const initialState: AuthSliceState = {
	token: null,
	authApiStatus: API_STATUS.IDLE,
};

export const authSlice = createSlice({
	name: "auth",
	initialState,
	reducers: {
		setToken: (state, action: PayloadAction<string | null>) => {
			state.token = action.payload;
		},
		setAuthApiStatus: (state, action: PayloadAction<API_STATUS>) => {
			state.authApiStatus = action.payload;
		},
	},
});

export const { setToken, setAuthApiStatus } = authSlice.actions;

export default authSlice.reducer;
