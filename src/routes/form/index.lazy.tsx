import { createLazyFileRoute } from "@tanstack/react-router";
import { ProfileForm } from "@/modules/form/Form";

export const Route = createLazyFileRoute("/form/")({
	component: ProfileForm,
});
