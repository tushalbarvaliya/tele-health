import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { API_STATUS } from "@/types/api.status.types";
import { setAuthApiStatus } from "./store/auth-slice";
import { signIn } from "./store/thunks/signin.thunk";

const loginFormSchema = z.object({
	email: z.string().min(1, { message: "Please enter a valid email." }).email(),
	password: z.string().min(1, { message: "Please enter a valid password." }),
});

type LoginFormValues = z.infer<typeof loginFormSchema>;

export function Login() {
	const { authApiStatus } = useAppSelector((state) => state.auth);
	const navigate = useNavigate();
	const dispatch = useAppDispatch();

	const form = useForm<LoginFormValues>({
		resolver: zodResolver(loginFormSchema),
		mode: "onChange",
	});

	const onSubmit = async (data: LoginFormValues) =>
		dispatch(
			signIn({
				body: {
					email: data.email,
					password: data.password,
				},
			}),
		);

	useEffect(() => {
		if (authApiStatus === API_STATUS.SUCCESS) {
			dispatch(setAuthApiStatus(API_STATUS.IDLE));
			navigate({ to: "/" });
		}
	}, [authApiStatus, navigate, dispatch]);

	return (
		<div className="h-full flex justify-center items-center">
			<Card className="max-w-sm w-full">
				<CardHeader>
					<CardTitle className="text-2xl">Login</CardTitle>
					<CardDescription>
						Enter your email below to login to your account
					</CardDescription>
				</CardHeader>
				<CardContent>
					<Form {...form}>
						<form onSubmit={form.handleSubmit(onSubmit)}>
							<div className="grid gap-4">
								<FormField
									control={form.control}
									name="email"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Username</FormLabel>
											<FormControl>
												<Input
													id="email"
													type="email"
													placeholder="m@example.com"
													{...field}
												/>
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>
								<FormField
									control={form.control}
									name="password"
									render={({ field }) => (
										<FormItem>
											<div className="flex items-center">
												<FormLabel>Password</FormLabel>
												<p className="ml-auto inline-block text-sm underline">
													Forgot your password?
												</p>
											</div>
											<FormControl>
												<Input id="password" type="password" {...field} />
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>
								<Button
									disabled={authApiStatus === API_STATUS.LOADING}
									type="submit"
									className="w-full"
								>
									Login
								</Button>
								<Button variant="outline" className="w-full">
									Login with Google
								</Button>
							</div>
						</form>
					</Form>
					<div className="mt-4 text-center text-sm">
						Don&apos;t have an account?{" "}
						<Link to="/signup" className="underline">
							Sign up
						</Link>
					</div>
				</CardContent>
			</Card>
		</div>
	);
}
