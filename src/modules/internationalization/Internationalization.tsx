import { Suspense } from "react";
import { useTranslation } from "react-i18next";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { supportedI18nLanguages } from "@/i18n/languages";
import { useI18nHook } from "@/i18n/useI18nHook";

// It's necessary to wrap the component with Suspense to use i18n.
export const Internationalization = () => (
	<Suspense fallback="loading">
		<I18nComponent />
	</Suspense>
);

function I18nComponent() {
	const { t, i18n } = useTranslation();
	const { currentLanguage } = useI18nHook();

	const changeLanguage = (lng: string) => i18n.changeLanguage(lng);

	return (
		<div className="h-full flex flex-col justify-center items-center">
			<div className="mb-[20px] text-[100px]">{t("title")}</div>
			<div>{t("select.option")}</div>
			<div className="my-8">
				<Select
					onValueChange={(e) => changeLanguage(e)}
					value={currentLanguage}
				>
					<SelectTrigger className="w-[180px]">
						<SelectValue placeholder="Language" />
					</SelectTrigger>
					<SelectContent>
						{supportedI18nLanguages.map((lang) => (
							<SelectItem key={lang.code} value={lang.code}>
								{lang.name}
							</SelectItem>
						))}
					</SelectContent>
				</Select>
			</div>
			<div className="text-red-500 max-w-[600px] text-left">
				<b>Note:</b> If you don't want
				<b className="mr-1">i18n(multi language support)</b>
				then you can delete
				<b className="ml-1">
					<br />
					1. i18n folder from src directory
					<br />
					2. locales folder from public directory
					<br />
					3. remove packages: i18next, i18next-browser-languagedetector,
					i18next-http-backend, react-i18next.
				</b>
			</div>
		</div>
	);
}
