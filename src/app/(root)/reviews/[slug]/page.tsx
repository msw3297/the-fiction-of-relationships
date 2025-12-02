import { notFound } from "next/navigation";
import { getReviewBySlug } from "../../../../../sanity/sanityUtils";
import LargeDivider from "@/components/ui/largeDivider";
import ReviewAttribution from "@/components/reviews/reviewPage/reviewAttribution";
import ReviewPageHeader from "@/components/reviews/reviewPage/reviewPageHeader";
import ReviewPageContent from "@/components/reviews/reviewPage/reviewPageContent";

type Props = {
  params: { slug: string };
};

export default async function ReviewPage({ params }: Props) {
  const { slug } = await params;

  const review = await getReviewBySlug(slug);

  if (!review) {
    return notFound();
  }

  return (
    <div
      className="
        h-full
        flex flex-col gap-4
      "
    >
      <ReviewPageHeader
        image={review.image}
        title={review.title}
        author={review.author}
        date={review._createdAt}
      />
      <ReviewPageContent review={review} />
      <div className="flex text-xs pt-4">
        <ReviewAttribution attribution={review.attribution} />
      </div>
      <LargeDivider />
    </div>
  );
}
