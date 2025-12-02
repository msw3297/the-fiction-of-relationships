import { arimo, alegreya } from "@/fonts";
import Header from "@/components/header/header";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div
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
            pt-[6%]
            pb-[6%]
          "
        >
          {children}
        </div>
      </main>
    </div>
  );
}
