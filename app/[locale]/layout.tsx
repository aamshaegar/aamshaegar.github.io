import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Geist, Geist_Mono } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import ThemeToggle from "@/components/beautiful/theme-toggle";
import LanguageSwitch from "@/components/language-switch";
import "../globals.css";

// Runs before the page is painted: the saved (or system) theme never flashes the wrong colours
const themeScript = `try{var t=localStorage.getItem("theme");var d=t==="dark"||(t!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d);document.documentElement.dataset.theme=d?"dark":"light"}catch(e){}`;

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    title: t("title"),
    description: t("description"),
    alternates: { languages: Object.fromEntries(routing.locales.map((l) => [l, `/${l}/`])) },
  };
}

const NAV = ["websites", "experience", "skills", "publications", "contact"] as const;
const NAV_KEY = { websites: "work", experience: "experience", skills: "skills", publications: "publications", contact: "contact" } as const;

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("nav");
  const f = await getTranslations("footer");

  return (
    <html lang={locale} className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col">
        <NextIntlClientProvider>
          <header className="sticky top-0 z-30 border-b bg-background/70 backdrop-blur-md">
            <nav className="mx-auto flex h-14 max-w-5xl items-center gap-5 px-6">
              <a href="#top" className="font-semibold tracking-tight">
                <span className="bg-linear-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent dark:from-sky-400 dark:to-cyan-300">Michele</span> Colombino
              </a>
              <div className="ml-auto hidden items-center gap-5 lg:flex">
                {NAV.map((id) => (
                  <a key={id} href={`#${id}`} className="text-sm text-muted-foreground hover:text-foreground">{t(NAV_KEY[id])}</a>
                ))}
              </div>
              <div className="ml-auto flex items-center gap-2 lg:ml-0">
                <LanguageSwitch />
                <ThemeToggle color="var(--color-primary)" />
              </div>
            </nav>
          </header>
          <main id="top" className="mx-auto w-full max-w-5xl flex-1 px-6 py-12">{children}</main>
          <footer className="border-t py-8 text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} Michele Colombino · {f("builtWith")}{" "}
            <a href="https://aamshaegar.github.io/nextjs-beautiful-suite" className="text-primary hover:underline">Beautiful Suite</a>
          </footer>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
