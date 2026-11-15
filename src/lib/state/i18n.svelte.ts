import { translations, supportedLanguages, type LanguageOption } from '#lib/data/translations';

class I18nState {
	currentLang = $state('en');

	constructor() {
		if (typeof window !== 'undefined') {
			const saved = localStorage.getItem('preferredLang');
			if (saved && translations[saved]) {
				this.currentLang = saved;
				document.documentElement.lang = saved;
			}
		}
	}

	setLang(lang: string) {
		if (translations[lang]) {
			this.currentLang = lang;
			if (typeof window !== 'undefined') {
				localStorage.setItem('preferredLang', lang);
				document.documentElement.lang = lang;
			}
		}
	}

	t(key: string): string {
		const dict = translations[this.currentLang] || translations.en;
		return dict[key] || translations.en[key] || key;
	}
}

export const i18n = new I18nState();
export { supportedLanguages, type LanguageOption };
