"use client";

import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
	DEFAULT_LOCALE,
	LOCALES,
	LOCALE_COOKIE_MAX_AGE,
	LOCALE_COOKIE_NAME,
	isLocale,
	type LocaleCode,
} from "@/constants";
import { useLocale } from "next-intl";
import { useRouter } from "next/navigation";
import { useTransition } from "react";

function LocaleSwitcher() {
	const locale = useLocale();
	const router = useRouter();
	const [isPending, startTransition] = useTransition();

	const activeLocale = isLocale(locale) ? locale : DEFAULT_LOCALE;

	function handleValueChange(value: string) {
		if (!isLocale(value) || value === activeLocale) {
			return;
		}

		document.cookie = `${LOCALE_COOKIE_NAME}=${value}; path=/; max-age=${LOCALE_COOKIE_MAX_AGE}; samesite=lax`;

		startTransition(() => {
			router.refresh();
		});
	}

	return (
		<Select value={activeLocale} onValueChange={handleValueChange} disabled={isPending}>
			<SelectTrigger aria-label="Select locale">
				<SelectValue placeholder="Language" />
			</SelectTrigger>
			<SelectContent>
				<SelectGroup>
					{LOCALES.map((entry) => (
						<SelectItem key={entry.code} value={entry.code as LocaleCode}>
							{entry.name}
						</SelectItem>
					))}
				</SelectGroup>
			</SelectContent>
		</Select>
	);
}

export { LocaleSwitcher };
