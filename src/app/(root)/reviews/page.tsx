import Subtitle from "@/components/subtitle";
import { getReviews } from "../../../../sanity/sanityUtils";

export default async function Reviews() {
  const reviews = await getReviews();
  return (
    <div>
      <Subtitle>Reviews</Subtitle>
    </div>
  )
}