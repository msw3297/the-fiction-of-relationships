import ReviewPageAuthor from "./reviewPageAuthor";
import ReviewPageTitle from "./reviewPageTitle";

type Props = {
  title: string;
  author: string;
};

export default function ReviewPageHeader(
  {title, author}: Props
) {
  return (
    <div className="
        flex flex-col
      "
    >
      <ReviewPageTitle>{title}</ReviewPageTitle>
      <ReviewPageAuthor>{author}</ReviewPageAuthor>
    </div>
  );
}