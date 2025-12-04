import ReviewCardsSkeleton from "@/components/reviews/reviewCardsSkeleton";
import ReviewsHeader from "@/components/reviews/reviewsHeader";
import LargeDivider from "@/components/ui/largeDivider";

export default function Loading() {
  return (
    <div className="flex flex-1 flex-col gap-4">
      <ReviewsHeader />
      <LargeDivider />
      <ReviewCardsSkeleton />
    </div>
  );
}
