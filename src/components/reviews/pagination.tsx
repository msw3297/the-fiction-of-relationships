import { Suspense } from "react";
import PaginationClient from "./paginationClient";

export default function Pagination({ totalPages }: { totalPages: number }) {
  return (
    <Suspense
      fallback={
        <div className="flex justify-center">Loading pagination...</div>
      }
    >
      <PaginationClient totalPages={totalPages} />
    </Suspense>
  );
}
