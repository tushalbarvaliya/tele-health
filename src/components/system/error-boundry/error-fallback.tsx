import type { FallbackProps } from "react-error-boundary";
import { Button } from "@/components/ui/button";

export function ErrorFallback({ error }: FallbackProps) {
	const onReportHandler = () => {
		// write your logic here
		// ex. api call with error details to send details to maintainers
		alert("Report successfully!");
		window.location.href = "/";
	};

	return (
		<div
			role="alert"
			className="h-screen w-full flex flex-col gap-y-4 justify-center items-center"
		>
			<p>Something went wrong!</p>
			<pre>{error.message}</pre>
			<div className="flex gap-x-4">
				<Button
					onClick={() => {
						window.location.href = "/";
					}}
				>
					Go to Home
				</Button>
				<Button onClick={onReportHandler}>Report to maintainers</Button>
			</div>
		</div>
	);
}
