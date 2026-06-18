import { createFileRoute } from "@tanstack/react-router";
import { Index } from "@/modules/index/Index";

export const Route = createFileRoute("/")({
	component: Index,
});
