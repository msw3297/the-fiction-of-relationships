import {
  fetchReviewsPages,
  getFilteredReviews,
} from "../../../../sanity/sanityUtils";
import { Review } from "@/types/review";
import ReviewsContainer from "@/components/reviews/reviewsContainer";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book Reviews",
  description: "Explore my book reviews, and thoughts on the books I've read",
  openGraph: {
    title: "Book reviews",
    description: "Explore my book reviews, and thoughs on the books I've read",
    type: "website",
    url: "https://thefictionofrelationships.com/reviews"
  },
};

export default async function Reviews(props: {
  searchParams?: Promise<{
    query?: string;
    page?: string;
    perPage?: string;
  }>;
}) {
  const searchParams = await props.searchParams;

  const query = searchParams?.query || "";
  const currentPage = Number(searchParams?.page) || 1;
  const reviewsPerPage = Number(searchParams?.perPage) || 8;

  const totalPages = await fetchReviewsPages(query, reviewsPerPage);

  const reviews: Review[] = await getFilteredReviews(
    query,
    currentPage,
    reviewsPerPage
  );

  return (
    <ReviewsContainer
      reviews={reviews}
      totalPages={totalPages}
      currentPage={currentPage}
      reviewsPerPage={reviewsPerPage}
    />
  );
}
