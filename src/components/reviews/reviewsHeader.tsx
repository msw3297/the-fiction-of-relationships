import { Suspense } from "react";
import PageTitle from "../ui/pageTitle";
import Search from "./search";

export default function ReviewsHeader() {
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
        <Search placeholder="Search reviews..." />
      </Suspense>
    </div>
  );
}
