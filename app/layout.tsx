import type { Metadata } from "next";
import "./globals.css";
import { cn } from "@/lib/utils";
import { BridgeProvider } from "@/components/bridge-provider";
import { Toaster } from "@/components/ui/sonner";

const appName = "FiftyPro";

export const metadata: Metadata = {
  title: `${appName} — ресторан`,
  description:
    "FiftyPro — искусство вкуса в чёрно-белых тонах. Гастрономия, где классика встречается с современностью.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={cn("font-sans scroll-smooth")}>
      <body className="flex min-h-screen flex-col bg-white text-neutral-950 antialiased">
        <BridgeProvider />
        <main className="flex-1">{children}</main>
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}