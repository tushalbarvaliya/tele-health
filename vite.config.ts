import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import { TanStackRouterVite } from "@tanstack/router-plugin/vite";
import react from "@vitejs/plugin-react-swc";
import { defineConfig } from "vite";
import { VitePWA, type VitePWAOptions } from "vite-plugin-pwa";

const manifestForPlugin: Partial<VitePWAOptions> = {
	registerType: "prompt",
	includeAssets: ["manifest-logos/*"],
	manifest: {
		short_name: "sf",
		name: "sf-react-shadcn-ts",
		icons: [
			{
				src: "manifest-logos/ico-16.ico",
				sizes: "16x16",
				type: "image/x-icon",
			},
			{
				src: "manifest-logos/ico-24.ico",
				sizes: "24x24",
				type: "image/x-icon",
			},
			{
				src: "manifest-logos/ico-32.ico",
				sizes: "32x32",
				type: "image/x-icon",
			},
			{
				src: "manifest-logos/ico-48.ico",
				sizes: "48x48",
				type: "image/x-icon",
			},
			{
				src: "manifest-logos/sf-logo-192.png",
				sizes: "192x192",
				type: "image/png",
			},
			{
				src: "manifest-logos/sf-logo-512.png",
				sizes: "512x512",
				type: "image/png",
			},
			{
				src: "manifest-logos/sf-logo-180.png",
				sizes: "180x180",
				type: "image/png",
			},
			{
				src: "manifest-logos/sf-logo-225.png",
				sizes: "225x225",
				type: "image/png",
			},
		],
		screenshots: [
			{
				src: "manifest-logos/desktop.png",
				sizes: "1919x927",
				type: "image/png",
				form_factor: "wide",
				label: "Homescreen",
			},
			{
				src: "manifest-logos/mobile.png",
				sizes: "380x820",
				type: "image/png",
				form_factor: "narrow",
				label: "Homescreen",
			},
		],
		start_url: "/",
		display: "standalone",
		theme_color: "#00848A",
		background_color: "#ffffff",
		scope: "/",
		orientation: "portrait",
	},
};

// https://vitejs.dev/config/
export default defineConfig({
	plugins: [
		TanStackRouterVite(),
		react(),
		VitePWA(manifestForPlugin),
		tailwindcss(),
	],
	resolve: {
		alias: {
			"@": path.resolve(__dirname, "./src"),
		},
	},
	build: {
		chunkSizeWarningLimit: 2000,
	},
});
