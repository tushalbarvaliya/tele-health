import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_STATUS } from "@/types/api.status.types";
import { setApiStatus, setItem } from "../singlePostSlice";

export const getSinglePost = createAsyncThunk(
	"get/single-post",
	async ({ postId }: { postId: number }, { dispatch }) => {
		dispatch(setApiStatus(API_STATUS.LOADING));
		try {
			const response = await axios.get(
				`https://jsonplaceholder.typicode.com/posts/${postId}`,
			);
			// success
			dispatch(setApiStatus(API_STATUS.SUCCESS));
			dispatch(setItem(response.data));
		} catch (_error) {
			// failure
			dispatch(setApiStatus(API_STATUS.FAILED));
			dispatch(setItem(null));
		}
	},
);
