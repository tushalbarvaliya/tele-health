import { createLazyFileRoute } from "@tanstack/react-router";
import { About } from "@/modules/about/About";

export const Route = createLazyFileRoute("/about/")({
	component: About,
});
