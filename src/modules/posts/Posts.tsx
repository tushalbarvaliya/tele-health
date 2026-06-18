import type { ColDef, GridReadyEvent } from "@ag-grid-community/core";
import { AgGridReact } from "@ag-grid-community/react";
import { useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useTheme } from "@/providers/theme-provider";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { API_STATUS } from "@/types/api.status.types";
import type { TPost } from "./store/posts-slice";
import { getPosts } from "./store/thunks/fetch-posts.thunk";

export const Posts = () => {
	// Row Data: The data to be displayed.
	const { items, apiStatus } = useAppSelector((state) => state.posts);
	const { theme } = useTheme();
	const dispatch = useAppDispatch();

	const navigate = useNavigate();

	const onOpenHandler = (id: number) => {
		navigate({ to: `/posts/${id}` });
	};

	// Column Definitions: Defines & controls grid columns.
	const [colDefs] = useState<ColDef[]>([
		{ field: "id", headerName: "ID" },
		{
			field: "title",
			headerName: "Title",
			filter: true,
			tooltipField: "title",
		},
		{ field: "body", headerName: "Body", tooltipField: "body" },
		{ field: "userId", headerName: "User ID" },
		{
			field: "id",
			headerName: "Action",
			cellRenderer: ({ data }: { data: TPost }) => (
				<button
					type="button"
					onClick={() => onOpenHandler(data.id)}
					className="text-blue-600"
				>
					Open
				</button>
			),
		},
	]);

	useEffect(() => {
		dispatch(getPosts());
	}, [dispatch]);

	const onGridReady = (e: GridReadyEvent) => {
		e.api.sizeColumnsToFit();
	};

	return (
		<div className="py-4 h-full">
			<div
				className={`${theme === "light" ? "ag-theme-quartz" : "ag-theme-quartz-dark"} h-full w-full`}
			>
				<AgGridReact
					rowData={items}
					columnDefs={colDefs}
					pagination={true}
					paginationPageSize={50}
					onGridReady={onGridReady}
					loading={apiStatus === API_STATUS.LOADING}
				/>
			</div>
		</div>
	);
};
