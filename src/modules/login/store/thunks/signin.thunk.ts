import { createAsyncThunk } from "@reduxjs/toolkit";
import { API_STATUS } from "@/types/api.status.types";
import { setAuthApiStatus, setToken } from "../auth-slice";

type SignInBody = {
	body: { email: string; password: string };
};

export type SignInResponse = {
	status: number;
	data: { token: string };
};

export type SignInResult = {
	success: boolean;
	data?: string;
	error?: string;
};

// assume fake API call
const ApiCall = () =>
	new Promise<SignInResponse>((resolve) => {
		setTimeout(() => {
			resolve({
				status: 200,
				data: {
					token: "fake-token",
				},
			});
		}, 1000);
	});

export const signIn = createAsyncThunk(
	"auth/signin",
	async ({ body }: SignInBody, { dispatch }) => {
		console.log("Sign in with email and password", body);
		dispatch(setAuthApiStatus(API_STATUS.LOADING));
		// Simulate API call
		try {
			const response = await ApiCall();
			// success
			dispatch(setAuthApiStatus(API_STATUS.SUCCESS));
			dispatch(setToken(response.data.token));
		} catch (_error) {
			// failure
			dispatch(setAuthApiStatus(API_STATUS.FAILED));
			dispatch(setToken(null));
		}
	},
);
