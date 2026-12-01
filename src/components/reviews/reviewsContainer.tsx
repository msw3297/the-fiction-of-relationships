"use client";

import ReviewsHeader from "./reviewsHeader"
import LargeDivider from "../ui/largeDivider"
import ReviewCards from "./reviewCards"
import Pagination from "./pagination"
import type { Review } from "@/types/review"
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation"

type Props = {
  reviews: Review[];
  totalPages: number;
  currentPage: number;
  reviewsPerPage: number;
}

export default function ReviewsContainer({
  reviews,
  totalPages,
  reviewsPerPage
}: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleReviewsPerPageChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());

    params.set("perPage", value);
    params.set("page", "1");

    router.push(`?${params.toString()}`);
  }

  return (
    <div className="flex flex-1 flex-col gap-4">
      <ReviewsHeader
        onReviewsPerPageChange={handleReviewsPerPageChange}
        reviewsPerPage={reviewsPerPage}
      />
      <LargeDivider />
      <ReviewCards reviews={reviews} />
      <Pagination totalPages={totalPages} />
    </div>
  )
}
