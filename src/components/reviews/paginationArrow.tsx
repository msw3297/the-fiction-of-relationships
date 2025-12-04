import clsx from "clsx";
import Link from "next/link";

export default function PaginationArrow(props: {
  href: string;
  direction: "left" | "right";
  isDisabled: boolean;
}) {
  const classname = clsx(
    "flex h-10 w-10 items-center justify-center rounded-md border text-(--main-text-color) shadow-xs",
    {
      "pointer-events-none text-gray-300": props.isDisabled,
      "hover:bg-gray-100": !props.isDisabled,
    },
  );

  let textContent = "";

  if (props.direction === "left") {
    textContent = "<-";
  } else if (props.direction === "right") {
    textContent = "->";
  }

  return (
    <Link href={props.href} className={classname}>
      {textContent}
    </Link>
  );
}
