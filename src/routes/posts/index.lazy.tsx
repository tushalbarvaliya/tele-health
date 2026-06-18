import { createLazyFileRoute } from "@tanstack/react-router";
import { Posts } from "@/modules/posts/Posts";

export const Route = createLazyFileRoute("/posts/")({
	component: Posts,
});
