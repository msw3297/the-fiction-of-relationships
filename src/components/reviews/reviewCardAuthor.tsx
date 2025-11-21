type Props = {
  children: React.ReactNode;
};

export default function ReviewCardAuthor({children}: Props) {
  return (
    <h4 
      className="
        font-arimo
        font-thin
        text-(--highlight-text-color) 
      "
    >
      {children}
    </h4>
  );
}