import ReviewCardsSkeleton from "@/components/reviews/reviewCardsSkeleton";
import PageTitle from "@/components/ui/pageTitle";
import LargeDivider from "@/components/ui/largeDivider";

export default function Loading() {
  return (
    <div className="flex flex-1 flex-col gap-4">
      <div className="h-20 flex flex-col">
        <PageTitle>Reviews</PageTitle>

        <div className="flex flex-row gap-8">
          <div className="h-10 w-64 bg-gray-200 animate-pulse rounded-sm" />
          <div className="h-10 w-24 bg-gray-200 animate-pulse rounded-sm" />
        </div>
      </div>

      <LargeDivider />

      <ReviewCardsSkeleton />
    </div>
  );
}
