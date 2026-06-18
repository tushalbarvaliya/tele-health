import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type SidebarSliceState = {
	isOpen: boolean;
};

const initialState: SidebarSliceState = {
	isOpen: false,
};

export const sidebarSlice = createSlice({
	name: "sidebar",
	initialState,
	reducers: {
		setSidebarVisibility: (state, action: PayloadAction<boolean>) => {
			state.isOpen = action.payload;
		},
		toogleSidebarVisibility: (state) => {
			state.isOpen = !state.isOpen;
		},
	},
});

export const { setSidebarVisibility, toogleSidebarVisibility } =
	sidebarSlice.actions;

export default sidebarSlice.reducer;
