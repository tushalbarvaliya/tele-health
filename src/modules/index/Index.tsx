export function Index() {
	return (
		<div className="flex h-full justify-center items-center">
			<img
				loading="eager"
				src="/images/logo.svg"
				alt="logo"
				width={1024}
				height={576}
				className="aspect-video max-h-[576px] max-w-[1024px] w-full h-full object-contain animate-pulse"
			/>
		</div>
	);
}
