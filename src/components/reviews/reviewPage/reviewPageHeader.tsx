import ReviewPageAuthor from "./reviewPageAuthor";
import ReviewPageTitle from "./reviewPageTitle";
import DetailsText from "@/components/ui/detailsText";
import LargeDivider from "@/components/ui/largeDivider";

import Link from "next/link";

type Props = {
  title: string;
  author: string;
  date: string;
};

export default function ReviewPageHeader({ title, author, date }: Props) {
  return (
    <div
      className="
        flex flex-row
      "
    >
      <div></div>
      <div>
        <Link
          className="text-(--highlight-text-color) underline text-xs hover:text-(--main-text-color)"
          href={"/reviews"}
        >
          {"<- Back To Reviews"}
        </Link>
        <div className="">
          <ReviewPageTitle>{title}</ReviewPageTitle>
          <ReviewPageAuthor>{author}</ReviewPageAuthor>
        </div>
        <DetailsText>{new Date(date).toLocaleDateString()}</DetailsText>
        <LargeDivider />
      </div>
    </div>
  );
}
