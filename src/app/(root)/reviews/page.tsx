import ReviewsHeader from "@/components/reviews/reviewsHeader";
import { getReviews } from "../../../../sanity/sanityUtils";
import { Review } from "../../../../types/review";
import ReviewCards from "@/components/reviews/reviewCards";
import LargeDivider from "@/components/ui/largeDivider";

export default async function Reviews() {
  const reviews: Review[] = await getReviews();
  
  return (
    <div 
      className="
        flex flex-1 flex-col gap-4
      "
    >
      <ReviewsHeader />
      <LargeDivider />
      <ReviewCards reviews={reviews} />
    </div>
  );
}