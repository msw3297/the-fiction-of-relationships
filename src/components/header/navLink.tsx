import Link from "next/link";

type Props = {
  href: string;
  label: string
};

export default function NavLink({href, label}: Props) {
  return (
    <Link 
      className="
        font-alegreya
        text-(--main-text-color)
        hover:text-(--highlight-text-color)
      "
      href={href} 
    >
      {label}
    </Link>
  );
}