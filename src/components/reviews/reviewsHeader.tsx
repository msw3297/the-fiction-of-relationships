import { Suspense } from "react";
import PageTitle from "../ui/pageTitle";
import Search from "./search";

type Props = {
  onReviewsPerPageChange: (value: string) => void;
  reviewsPerPage: number;
};

export default function ReviewsHeader({
  onReviewsPerPageChange,
  reviewsPerPage
}: Props) {
  return (
    <div
      className="
        h-20
        flex flex-col
      "
    >
      <PageTitle>Reviews</PageTitle>
      <Suspense
        fallback={
          <div className="w-full p-1 border-b border-(--highlight-text-color)">
            Loading search...
          </div>
        }
      >
        <div
          className="flex flex-row gap-8"
        >
          <Search placeholder="Search reviews..." />
          <select
            title="Reviews per page"
            name="numberOfReviews"
            value={reviewsPerPage}
            className="border border-gray-300 p-2"
            onChange={(e) => onReviewsPerPageChange(e.target.value)}
          >
            {Array.from({ length: 18 }, (_, i) => i + 3).map((number) => (
              <option key={number} value={number}>
                {number}
              </option>
            ))}
          </select>
        </div>
      </Suspense>
    </div>
  );
}
