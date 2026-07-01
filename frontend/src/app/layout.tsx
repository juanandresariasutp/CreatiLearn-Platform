import type { Metadata } from "next";
import "./globals.css";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Creati Learn",
  description: "Plataforma web para crear, gestionar y consumir cursos online.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={cn("h-full antialiased", "font-sans")}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
