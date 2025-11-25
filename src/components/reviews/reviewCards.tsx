import { Review } from "../../../types/review";
import ReviewCard from "./reviewCard/reviewCard";
import SmallDivider from "../ui/smallDivider";

type Props = {
  reviews: Review[];
};

export default function ReviewCards({reviews}: Props) {
  return (
    <div
      className="
      flex-1 flex flex-col gap-4
      "
    >
      {
        reviews.map((review) => (
          <div key={review._id} className="flex flex-col gap-4">
            <ReviewCard reviewData={review} />
            <SmallDivider />
          </div>
        ))
      }
    </div>
  );
}