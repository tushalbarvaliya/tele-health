import { createRootRoute } from "@tanstack/react-router";
import { Root } from "@/modules/__root/Root";
import { NotFound } from "@/modules/not-found/not-found";

export const Route = createRootRoute({
	component: Root,
	notFoundComponent: NotFound,
});
