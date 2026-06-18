import { createLazyFileRoute } from "@tanstack/react-router";
import { SinglePost } from "@/modules/posts/single-post/single-post";

export const Route = createLazyFileRoute("/posts/$postId")({
	component: SinglePost,
});
