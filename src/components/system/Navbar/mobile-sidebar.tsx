import { Link, useLocation } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { NavigationData } from "@/components/system/navbar/navigation-data";
import {
	setSidebarVisibility,
	toogleSidebarVisibility,
} from "@/components/system/navbar/store/sidebar-slice";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { useAppDispatch, useAppSelector } from "@/store/store";

const NavToggleBtn = () => {
	const dispatch = useAppDispatch();

	return (
		<Button
			variant="outline"
			size="icon"
			className="shrink-0 flex md:hidden"
			onClick={() => dispatch(toogleSidebarVisibility())}
		>
			<Menu className="h-5 w-5" />
			<span className="sr-only">Toggle navigation menu</span>
		</Button>
	);
};

export const MobileSidebar = () => {
	const { isOpen } = useAppSelector((state) => state.sidebar);
	const { pathname } = useLocation();

	const dispatch = useAppDispatch();

	const onCloseHandler = () => dispatch(setSidebarVisibility(false));

	return (
		<Sheet open={isOpen} onOpenChange={() => onCloseHandler()}>
			<NavToggleBtn />
			<SheetContent side="left">
				<nav className="grid gap-6 text-lg font-medium">
					<Link
						to="/"
						onClick={() => onCloseHandler()}
						className="flex w-[40px] items-center gap-2 text-lg font-semibold"
					>
						<img
							loading="eager"
							src="/images/sf-logo.svg"
							alt="sf-logo"
							className="aspect-square w-full object-contain rounded-md"
							height={24}
							width={24}
						/>
						<span className="sr-only">SF</span>
					</Link>
					{NavigationData.map((item) => (
						<Link
							key={item.title}
							to={item.url}
							onClick={() => onCloseHandler()}
							className={`hover:text-foreground ${item.url === pathname ? "text-foreground" : "text-muted-foreground"}`}
						>
							{item.title}
						</Link>
					))}
				</nav>
			</SheetContent>
		</Sheet>
	);
};
