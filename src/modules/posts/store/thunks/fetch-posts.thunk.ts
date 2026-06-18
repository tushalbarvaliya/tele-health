import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_STATUS } from "@/types/api.status.types";
import { setApiStatus, setItems } from "../posts-slice";

export const getPosts = createAsyncThunk(
	"get/posts",
	async (_, { dispatch }) => {
		dispatch(setApiStatus(API_STATUS.LOADING));
		try {
			const response = await axios.get(
				"https://jsonplaceholder.typicode.com/posts",
			);
			// success
			dispatch(setApiStatus(API_STATUS.SUCCESS));
			dispatch(setItems(response.data));
		} catch (_error) {
			// failure
			dispatch(setApiStatus(API_STATUS.FAILED));
			dispatch(setItems([]));
		}
	},
);
