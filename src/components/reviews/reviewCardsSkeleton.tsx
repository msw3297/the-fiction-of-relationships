import SmallDivider from "../smallDivider";
import ReviewCardSkeleton from "./reviewCardSkeleton";

export default function ReviewCardsSkeleton() {
  return (
    <div
      className="
        flex-1 flex flex-col gap-4
      "
    >
      {
        Array.from({length: 6}).map((_, index) => (
          <div key={index} className="flex flex-col gap-4">
            <ReviewCardSkeleton />
            <SmallDivider />
          </div>
        ))
      }
    </div>
  );
}