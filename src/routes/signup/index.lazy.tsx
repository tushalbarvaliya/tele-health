import { createLazyFileRoute } from "@tanstack/react-router";
import { SignUp } from "@/modules/signup/SignUp";

export const Route = createLazyFileRoute("/signup/")({
	component: SignUp,
});
