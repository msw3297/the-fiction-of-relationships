type Props = {
  children: React.ReactNode;
};

export default function ReviewPageTitle({children}: Props) {
  return (
    <h1 className="
        font-arimo
        text-(--title-text-color)
        text-4xl
      "
    >
      {children}
    </h1>
  );
}
