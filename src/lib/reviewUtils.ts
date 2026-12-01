import { Review } from "@/types/review";

export function createBookCoverAltString(reviewData: Review): string {
  return `Book cover for ${reviewData.title} by ${reviewData.author}`;
}

export function createReviewDateString(reviewData: Review): string {
  return new Date(reviewData._createdAt).toLocaleDateString("en-GB");
}
