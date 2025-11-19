import Title from "./title";
import Nav from "./nav";
import Link from "next/link";

export default function Header() {
  return (
    <header 
      className="
      sticky top-0 z-50
      bg-(--main-bg-color)
      h-15 md:h-13 w-full
      border-b-3 border-black/10
      flex justify-center
      shadow-sm
      "
    >
      <div className="
        w-[90%] max-w-[900px]
        mx-auto
        flex flex-col items-start justify-around md:flex-row md:items-center md:justify-between
        "
      >
        <Title />
        <Nav />
      </div>
    </header>
  );
}