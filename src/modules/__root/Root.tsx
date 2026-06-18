import { Outlet } from "@tanstack/react-router";
import { ErrorBoundary } from "react-error-boundary";
import { Toaster } from "sonner";
import { ErrorFallback } from "@/components/system/error-boundry/error-fallback";
import { NavBar } from "@/components/system/navbar/NavBar";
import { AuthGuard } from "@/guards/auth-guard";
import { NavbarGuard } from "@/guards/navbar-guard";
import { ThemeProvider } from "@/providers/theme-provider";

export const Root = () => (
	<ErrorBoundary FallbackComponent={ErrorFallback}>
		<div className="h-screen flex flex-col overflow-hidden">
			<ThemeProvider defaultTheme="light" storageKey="my-ui-theme">
				<AuthGuard>
					<Toaster />
					<NavbarGuard>
						<NavBar />
					</NavbarGuard>
					<div className="grow overflow-y-auto px-4 md:px-6">
						<Outlet />
					</div>
				</AuthGuard>
			</ThemeProvider>
		</div>
	</ErrorBoundary>
);
