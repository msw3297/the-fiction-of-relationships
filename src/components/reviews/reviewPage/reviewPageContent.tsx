import type { Review } from "../../../../types/review";
import { PortableText } from "@portabletext/react";
import { portableTextComponents } from "./portableTextComponents";

type Props = {
  review: Review;
};

export default function ReviewPageContent({review}: Props) {
  return (
    <PortableText
      value={review.content}
      components={portableTextComponents}
    />
  );
}