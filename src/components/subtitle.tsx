type Props = {
  children: React.ReactNode;
};

export default function Subtitle({children}: Props) {
  return (
    <h2 className="
      font-arimo
      text-3xl
      text-(--main-text-color)
      "
    >  
      {children}
    </h2>
  );
}