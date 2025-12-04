import ReviewsHeader from "@/components/reviews/reviewsHeader";
import { getReviews, searchReviews } from "../../../../sanity/sanityUtils";
import { Review } from "@/types/review";
import ReviewCards from "@/components/reviews/reviewCards";
import LargeDivider from "@/components/ui/largeDivider";

export default async function Reviews(props: {
  searchParams?: Promise<{
    query?: string;
    page?: string;
  }>;
}) {
  const searchParams = await props.searchParams;
  const query = searchParams?.query || "";

  let reviews: Review[] = [];

  if (query.length > 0) {
    reviews = await searchReviews(query);
  } else {
    reviews = await getReviews();
  }

  return (
    <div className="flex flex-1 flex-col gap-4">
      <ReviewsHeader />
      <LargeDivider />
      <ReviewCards reviews={reviews} />
    </div>
  );
}
