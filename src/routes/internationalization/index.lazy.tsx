import { createLazyFileRoute } from "@tanstack/react-router";
import { Internationalization } from "@/modules/internationalization/Internationalization";

export const Route = createLazyFileRoute("/internationalization/")({
	component: Internationalization,
});
