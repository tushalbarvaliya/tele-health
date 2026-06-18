import { useEffect } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Route } from "@/routes/posts/$postId.lazy";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { getSinglePost } from "./store/thunks/fetch-single-post.thunk";

export const SinglePost = () => {
	const { postId } = Route.useParams();
	const { item, apiStatus } = useAppSelector((state) => state.singlePost);
	const dispatch = useAppDispatch();

	useEffect(() => {
		dispatch(getSinglePost({ postId: Number(postId) }));
	}, [dispatch, postId]);

	return (
		<div className="h-full flex justify-center items-center max-w-[600px] mx-auto">
			{apiStatus === "loading" ? (
				<Skeleton className="h-[125px] w-full rounded-xl" />
			) : null}
			{apiStatus === "failed" ? <div>Failed to load post.</div> : null}
			{apiStatus === "success" && item ? (
				<div className="">
					<h1 className="text-3xl text-center font-bold mb-4">Post Details</h1>
					<div className="flex flex-col gap-y-2">
						<span className="text-md">
							<b>ID:</b> {item.id}
						</span>
						<span className="text-md">
							<b>Title:</b> {item.title}
						</span>
						<span className="text-md">
							<b>Body:</b> {item.body}
						</span>
						<span className="text-md">
							<b>User ID:</b> {item.userId}
						</span>
					</div>
				</div>
			) : null}
		</div>
	);
};
