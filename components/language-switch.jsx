"use client";

import { useLocale, useTranslations } from "next-intl";
import LanguageChange from "@/components/beautiful/language-change";
import { usePathname, useRouter } from "@/i18n/navigation";

const LANGUAGES = [
    { id: "it", name: "Italiano", flag: "🇮🇹" },
    { id: "en", name: "English", flag: "🇬🇧" },
];

// The suite's LanguageChange, hooked to next-intl: /en/ ⇄ /it/ (keeps the #section)
export default function LanguageSwitch() {
    const locale = useLocale();
    const router = useRouter();
    const pathname = usePathname();
    const t = useTranslations("nav");
    return (
        <LanguageChange value={locale} languages={LANGUAGES} label={t("language")} variant="compact" showLabel={false}
            color="var(--color-primary)"
            onChange={(id) => router.replace(`${pathname}${window.location.hash}`, { locale: id, scroll: false })} />
    );
}
