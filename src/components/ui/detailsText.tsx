type Props = {
  children: React.ReactNode;
};

export default function DetailsText({children}: Props) {
  return (
    <p 
      className="
        font-alegreya
        text-(--highlight-text-color)
        pt-4
      "
    >
      {children}
    </p>
  );
}