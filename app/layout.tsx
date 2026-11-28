import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import ThemeToggle from "@/components/beautiful/theme-toggle";
import "./globals.css";

// Runs before the page is painted: the saved (or system) theme never flashes the wrong colours
const themeScript = `try{var t=localStorage.getItem("theme");var d=t==="dark"||(t!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d);document.documentElement.dataset.theme=d?"dark":"light"}catch(e){}`;

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Michele Colombino · Full Stack AI Developer",
  description: "Researcher, AI engineer and full-stack developer in Turin. Knowledge Management, Agentic AI, Generative AI and web platforms.",
};

const NAV = [
  ["#websites", "Work"],
  ["#experience", "Experience"],
  ["#skills", "Skills"],
  ["#publications", "Publications"],
  ["#contact", "Contact"],
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col">
        <header className="sticky top-0 z-30 border-b bg-background/70 backdrop-blur-md">
          <nav className="mx-auto flex h-14 max-w-5xl items-center gap-5 px-6">
            <a href="#top" className="font-semibold tracking-tight">
              <span className="bg-linear-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent dark:from-sky-400 dark:to-cyan-300">Michele</span> Colombino
            </a>
            <div className="ml-auto hidden items-center gap-5 md:flex">
              {NAV.map(([href, label]) => (
                <a key={href} href={href} className="text-sm text-muted-foreground hover:text-foreground">{label}</a>
              ))}
            </div>
            <div className="ml-auto md:ml-0"><ThemeToggle color="var(--color-primary)" /></div>
          </nav>
        </header>
        <main id="top" className="mx-auto w-full max-w-5xl flex-1 px-6 py-12">{children}</main>
        <footer className="border-t py-8 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Michele Colombino · built with{" "}
          <a href="https://aamshaegar.github.io/nextjs-beautiful-suite" className="text-primary hover:underline">Beautiful Suite</a>
        </footer>
      </body>
    </html>
  );
}
