type Props = {
  children: React.ReactNode;
};

export default function ReviewCardTitle({children}: Props) {
  return (
    <h3
      className="
        font-arimo
        text-xl
        text-(--title-text-color)
      "
    >
      {children}
    </h3>
  );
}
