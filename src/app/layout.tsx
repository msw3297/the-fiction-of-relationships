import "./globals.css";
import type { Metadata } from "next";

import { arimo, alegreya } from "@/fonts";
import Header from "@/components/header/header";

export const metadata: Metadata = {
  title: "The Fiction Of Relationships",
  description: "Book reviews and what I've read!",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`
          min-h-screen
          ${arimo.variable} ${alegreya.variable} antialiased
          flex flex-col
          bg-(--secondary-bg-color)
        `}
      >
        <Header />

        <main
          className="
            flex flex-1 flex-col items-center
            w-[90%] max-w-[900px] mx-auto px-4
            bg-(--main-bg-color)
          "
        >
          <div
            className="
              w-full
              max-w-[700px]
              flex-1
              flex flex-col
              pt-[8%]
              pb-[8%]
            "
          >
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}