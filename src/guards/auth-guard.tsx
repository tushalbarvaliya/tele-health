import { useLocation, useNavigate } from "@tanstack/react-router";
import { type PropsWithChildren, useEffect } from "react";
import { useAppSelector } from "@/store/store";

// add public routes here
const publicRoutes = ["/login", "/signup"];

export const AuthGuard = ({ children }: PropsWithChildren) => {
	const { token } = useAppSelector((state) => state.auth);
	const location = useLocation();
	const navigate = useNavigate();

	useEffect(() => {
		const isPublicRoutes = publicRoutes.includes(location.pathname);
		if (!isPublicRoutes && !token) {
			navigate({ to: "/login" });
		}
	}, [location, token, navigate]);

	return children;
};
