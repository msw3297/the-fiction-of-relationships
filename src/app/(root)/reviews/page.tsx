import ReviewsHeader from "@/components/reviews/reviewsHeader";
import {
  fetchReviewsPages,
  getFilteredReviews,
} from "../../../../sanity/sanityUtils";
import { Review } from "@/types/review";
import ReviewCards from "@/components/reviews/reviewCards";
import LargeDivider from "@/components/ui/largeDivider";
import Pagination from "@/components/reviews/pagination";

const ITEMS_PER_PAGE = 6;

export default async function Reviews(props: {
  searchParams?: Promise<{
    query?: string;
    page?: string;
  }>;
}) {
  const searchParams = await props.searchParams;
  const query = searchParams?.query || "";
  const currentPage = Number(searchParams?.page) || 1;
  const totalPages = await fetchReviewsPages(query, 3);

  let reviews: Review[] = [];

  reviews = await getFilteredReviews(query, currentPage, 3);

  return (
    <div className="flex flex-1 flex-col gap-4">
      <ReviewsHeader />
      <LargeDivider />
      <ReviewCards reviews={reviews} />
      <Pagination totalPages={totalPages} />
    </div>
  );
}
