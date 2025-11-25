import { notFound } from "next/navigation";
import { getReviewBySlug } from "../../../../../sanity/sanityUtils";
import { PortableText } from "next-sanity";
import LargeDivider from "@/components/ui/largeDivider";
import Link from "next/link";
import ReviewAttribution from "@/components/reviews/reviewPage/reviewAttribution";
import { portableTextComponents } from "@/components/reviews/reviewPage/portableTextComponents";
import ReviewPageHeader from "@/components/reviews/reviewPage/reviewPageHeader";
import ReviewPageContent from "@/components/reviews/reviewPage/reviewPageContent";

type Props = {
  params: {slug: string}
};

export default async function ReviewPage({params}: Props) {
  const {slug} =  await params;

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
      />
      <ReviewPageContent 
        review={review} 
      />
      <ReviewAttribution 
        attribution={review.attribution}
      />
      <LargeDivider />
      <Link 
        href={"/reviews"} 
      >
        {"< Back To Reviews"}
      </Link>
    </div>
  );
}