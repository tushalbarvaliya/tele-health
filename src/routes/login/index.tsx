import { createFileRoute } from "@tanstack/react-router";
import { Login } from "@/modules/login/Login";

export const Route = createFileRoute("/login/")({
	component: Login,
});
