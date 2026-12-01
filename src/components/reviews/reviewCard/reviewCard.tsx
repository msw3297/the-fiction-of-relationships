import { Review } from "../../../types/review";
import Image from "next/image";
import DetailsText from "../../ui/detailsText";
import ReviewCardTitle from "./reviewCardTitle";
import ReviewCardAuthor from "./reviewCardAuthor";
import Link from "next/link";
import {
  createBookCoverAltString,
  createReviewDateString,
} from "../../../lib/reviewUtils";

type Props = {
  reviewData: Review;
};

export default function ReviewCard({ reviewData }: Props) {
  const imageAlt = createBookCoverAltString(reviewData);
  const dateString = createReviewDateString(reviewData);

  return (
    <Link
      href={`/reviews/${reviewData.slug}`}
      className="
        h-40 w-full
        px-4
        flex flex-row items-center gap-6
       bg-gray-50
       hover:bg-gray-200
        transition
        rounded-sm
        overflow-hidden
        cursor-pointer
        shadow-2xs
      "
    >
      {reviewData.image && (
         <Image
          src={reviewData.image}
          alt={imageAlt}
          width={100}
          height={100}
          className="object-cover rounded-sm border border-(--secondary-bg-color)"
        />
      )}

      <div
        className="
        flex flex-col items-start
        "
      >
        <ReviewCardTitle>{reviewData.title}</ReviewCardTitle>
        <ReviewCardAuthor>{reviewData.author}</ReviewCardAuthor>
        <DetailsText>{dateString}</DetailsText>
      </div>
    </Link>
  );
}
