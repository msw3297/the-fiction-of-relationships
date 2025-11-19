type Props = {
  children: React.ReactNode;
};

export default function BodyText({children}: Props) {
  return (
    <p className="
      font-alegreya
      text-(--main-text-color)
      font-normal
      leading-[1.6]
      "
    >
      {children}
    </p>
  );
}