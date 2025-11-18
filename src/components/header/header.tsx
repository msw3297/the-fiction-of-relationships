import Title from "./title";
import Nav from "./nav";
import Link from "next/link";

export default function Header() {
  return (
    <header 
      className="
        h-13 
        border-b-3 border-black/10
        flex flex-row items-center justify-between
        px-4
      "
    >
      <Title />
      <Nav />
    </header>
  );
}