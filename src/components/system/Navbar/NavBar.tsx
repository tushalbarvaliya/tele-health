import { useNavigate } from "@tanstack/react-router";
import { CircleUser } from "lucide-react";
import { DesktopNavbar } from "@/components/system/navbar/desktop-navbar";
import { MobileSidebar } from "@/components/system/navbar/mobile-sidebar";
import { setToken } from "@/modules/login/store/auth-slice";
import { useAppDispatch } from "@/store/store";
import { Button } from "../../ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "../../ui/dropdown-menu";
import { ModeToggle } from "../../ui/mode-toggle";

export const NavBar = () => {
	const navigate = useNavigate();
	const dispatch = useAppDispatch();

	const onLogoutHandler = () => {
		dispatch(setToken(null));
		navigate({ to: "/login" });
	};

	return (
		<header className="max-h-[4rem] h-full flex items-center gap-4 border-b bg-background px-4 md:px-6">
			{/* Hide on mobile */}
			<DesktopNavbar />
			{/* Shows on mobile */}
			<MobileSidebar />
			{/* Right side action buttons, Always on screen */}
			<div className="flex w-full items-center gap-4 md:ml-auto md:gap-2 lg:gap-4">
				<div className="ml-auto" />
				<ModeToggle />
				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<Button variant="secondary" size="icon" className="rounded-full">
							<CircleUser className="h-5 w-5" />
							<span className="sr-only">Toggle user menu</span>
						</Button>
					</DropdownMenuTrigger>
					<DropdownMenuContent align="end">
						<DropdownMenuLabel>My Account</DropdownMenuLabel>
						<DropdownMenuSeparator />
						<DropdownMenuItem>Settings</DropdownMenuItem>
						<DropdownMenuItem>Support</DropdownMenuItem>
						<DropdownMenuSeparator />
						<DropdownMenuItem onClick={() => onLogoutHandler()}>
							Logout
						</DropdownMenuItem>
					</DropdownMenuContent>
				</DropdownMenu>
			</div>
		</header>
	);
};
