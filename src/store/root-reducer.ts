import { combineSlices } from "@reduxjs/toolkit";
import sidebarSlice from "@/components/system/navbar/store/sidebar-slice";
import authSlice from "@/modules/login/store/auth-slice";
import singlePostSlice from "@/modules/posts/single-post/store/singlePostSlice";
import postsSlice from "@/modules/posts/store/posts-slice";

export const rootReducer = combineSlices({
	auth: authSlice,
	sidebar: sidebarSlice,
	posts: postsSlice,
	singlePost: singlePostSlice,
});
