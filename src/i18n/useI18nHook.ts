import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { supportedI18nLanguages } from "./languages";

const defaultLanguage = "en";

export const useI18nHook = () => {
	const { i18n } = useTranslation();
	const currentLanguage = i18n.language;

	const [lng, setLng] = useState<string>();

	useEffect(() => {
		const newLng =
			!currentLanguage ||
			!supportedI18nLanguages.map((l) => l.code).includes(currentLanguage)
				? defaultLanguage
				: currentLanguage;
		setLng(newLng);
		i18n.changeLanguage(newLng);
	}, [currentLanguage, i18n.changeLanguage]);

	return { currentLanguage: lng };
};
