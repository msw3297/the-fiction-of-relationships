type Props = {
  children: React.ReactNode;
};

export default function ReviewPageAuthor({ children }: Props) {
  return (
    <h2
      className="
        font-arimo
        text-(--main-text-color)
        text-xl
      "
    >
      {children}
    </h2>
  );
}
