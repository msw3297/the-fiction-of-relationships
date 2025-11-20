import { arimo, alegreya } from "@/fonts";
import Header from "@/components/header/header";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      className={`
        ${arimo.variable} ${alegreya.variable} antialiased
        flex flex-col min-h-screen
        bg-(--secondary-bg-color)
      `}
    >
      <Header />
      <main className="
        h-full w-[90%] max-w-[900px] mx-auto px-4
        bg-(--main-bg-color)
        grow
        "
      >
        <div className="
          max-w-[700px] mx-auto
          pt-12
          pb-12
          "
        >
          {children}
        </div>
      </main>
    </div>
  );
}
