import ReviewsHeader from "@/components/reviews/reviewsHeader";
import { getReviews } from "../../../../sanity/sanityUtils";
import { Review } from "../../../../types/review";
import ReviewCards from "@/components/reviews/reviewCards";
import LargeDivider from "@/components/largeDivider";

export default async function Reviews() {
  const reviews: Review[] = await getReviews();
  
  return (
    <ReviewCards reviews={reviews} />
  );
}