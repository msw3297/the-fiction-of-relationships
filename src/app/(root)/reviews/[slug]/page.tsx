import { notFound } from "next/navigation";
import { getReviewBySlug } from "../../../../../sanity/sanityUtils";
import LargeDivider from "@/components/ui/largeDivider";
import ReviewAttribution from "@/components/reviews/reviewPage/reviewAttribution";
import ReviewPageHeader from "@/components/reviews/reviewPage/reviewPageHeader";
import ReviewPageContent from "@/components/reviews/reviewPage/reviewPageContent";
import { Metadata } from "next";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const review = await getReviewBySlug(slug);

  if (!review) {
    return {
      title: "Review not found"
    };
  }

  return {
    title: `${review.title} by ${review.author}`,
    description: `Read my review of ${review.title} by ${review.author} on The Fiction Of Relationships`,
    openGraph: {
      title: `${review.title} by ${review.author}`,
      description: `Read my review of ${review.title} by ${review.author}`,
      type: "article",
      images: review.image
        ? [
          {
            url: review.image,
            alt: `Book cover for ${review.title} by ${review.author}`,
          },
        ]
        : [],
    }
  };
}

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
