import "./globals.css";

import { Analytics } from "@vercel/analytics/next";
import { geist, geistMono, gliker, poppins } from "../components/ui/fonts";
import type { Metadata } from "next";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: {
    default: "Lucas Andrade — Blog",
    template: "%s | Lucas Andrade",
  },
  description:
    "Blog pessoal sobre JavaScript, React e desenvolvimento frontend. As minhas memórias de estudo em forma de texto.",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Lucas Andrade — Blog",
  },
  twitter: {
    card: "summary",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={cn(
        "h-full antialiased",
        gliker.variable,
        geistMono.variable,
        poppins.variable,
        geist.variable,
      )}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
