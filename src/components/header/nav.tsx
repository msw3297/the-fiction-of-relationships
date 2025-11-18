import NavLink from "./navLink";

export default function Nav() {
  return (
    <nav
      className="
        flex flex-row gap-4
      "
    >
      <NavLink href="/reviews" label="Reviews" />
      <NavLink href="/about" label="About" />
      <NavLink href="/contact" label="Contact" />
    </nav>
  );
}