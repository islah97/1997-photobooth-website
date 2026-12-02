import type { Metadata } from "next";
import Link from "next/link";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 | The 1997 Photobooth",
};

export default function GlobalNotFound() {
  return (
    <html lang="ms" className={fontVariables}>
      <body className="flex min-h-svh flex-col items-center justify-center px-6 text-center">
        <p className="label-caps text-gold">404</p>
        <h1 className="mt-5 text-4xl font-medium sm:text-5xl">Halaman tidak ditemui</h1>
        <p lang="en" className="mt-3">
          Page not found
        </p>
        <div className="mt-10 flex gap-6">
          <Link href="/ms" className="label-caps text-champagne underline underline-offset-8">
            Laman Utama
          </Link>
          <Link href="/en" lang="en" className="label-caps text-champagne underline underline-offset-8">
            Home
          </Link>
        </div>
      </body>
    </html>
  );
}
