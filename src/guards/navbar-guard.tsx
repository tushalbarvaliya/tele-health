import { useLocation } from "@tanstack/react-router";
import type { PropsWithChildren } from "react";

// add routes that don't need the navbar
const publicRoutes = ["/login", "/signup"];

export const NavbarGuard = ({ children }: PropsWithChildren) => {
	const location = useLocation();
	const isPublicRoutes = publicRoutes.includes(location.pathname);
	return !isPublicRoutes ? children : null;
};
