import { Review } from "../../../types/review";
import Image from "next/image";
import Subtitle from "../subtitle";
import DetailsText from "../detailsText";
import ReviewCardTitle from "./reviewCardTitle";
import ReviewCardAuthor from "./reviewCardAuthor";
import Link from "next/link";

type Props = {
  reviewData: Review;
};

export default function ReviewCard({reviewData}: Props) {
  const imageAlt = `Book cover for ${reviewData.title} by ${reviewData.author}`;
  const dateString = new Date(reviewData._createdAt).toLocaleDateString();

  return (
    <Link 
      href={`/reviews/${reviewData.slug}`}
      className="
        h-40 w-full
        px-4
        flex flex-row items-center gap-4
       bg-gray-50
       hover:bg-gray-200
        transition
        rounded-sm
        overflow-hidden
        cursor-pointer
        shadow-2xs
      "
    >
      <Image
        src={reviewData.image}
        alt={imageAlt}
        width={100}
        height={100}
        className="object-cover rounded-sm border border-(--secondary-bg-color)"
      />

      <div className="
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