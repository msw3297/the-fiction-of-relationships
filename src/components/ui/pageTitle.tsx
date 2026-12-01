type Props = {
  children: React.ReactNode;
};

export default function PageTitle({children}: Props) {
  return (
    <h2 className="
      font-arimo
      text-3xl
      text-(--title-text-color)
      pb-2
      "
    >
      {children}
    </h2>
  );
}
