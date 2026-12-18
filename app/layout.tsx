import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pokédex Next",
  description: "Un Pokédex simple avec Next.js et PokéAPI",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>
        <header className="bg-red-600 p-4 text-white shadow">
          <Link href="/" className="text-2xl font-bold">
            Pokédex
          </Link>
        </header>
        <main className="mx-auto max-w-5xl p-4">{children}</main>
      </body>
    </html>
  );
}
