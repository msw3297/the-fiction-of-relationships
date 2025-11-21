type Props = {
  children: React.ReactNode;
};

export default function Subtitle({children}: Props) {
  return (
    <h2 
      className="
      font-arimo
      text-xl
      text-(--main-text-color)
      "
    >
      {children}
    </h2>
  );
}