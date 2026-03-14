"use client";

import { usePathname, useSearchParams } from "next/navigation";
import PaginationArrow from "./paginationArrow";

export default function PaginationClient({
  totalPages,
}: {
  totalPages: number;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentPage = Number(searchParams.get("page")) || 1;

  const createPageURL = (pageNumber: number | string) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", pageNumber.toString());
    return `${pathname}?${params.toString()}`;
  };

  return (
    <div className="flex flex-row gap-6 justify-between">
      <PaginationArrow
        href={createPageURL(currentPage - 1)}
        isDisabled={currentPage <= 1}
        direction="left"
      />
      <PaginationArrow
        href={createPageURL(currentPage + 1)}
        isDisabled={currentPage >= totalPages}
        direction="right"
      />
    </div>
  );
}
