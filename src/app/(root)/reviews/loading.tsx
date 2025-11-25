import LargeDivider from "@/components/ui/largeDivider";
import ReviewCardsSkeleton from "@/components/reviews/reviewCardsSkeleton";
import ReviewsHeader from "@/components/reviews/reviewsHeader";

export default function Loading() {
  return (
    <div 
      className="
        flex flex-1 flex-col gap-4
      "
    >
      <ReviewsHeader />
      <LargeDivider />
      <ReviewCardsSkeleton />
    </div>
  );
}