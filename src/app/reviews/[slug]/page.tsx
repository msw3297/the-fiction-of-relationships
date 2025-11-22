import { notFound } from "next/navigation";
import { getReviewBySlug } from "../../../../sanity/sanityUtils";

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
    <div>
      <h1>{review?.title}</h1>
    </div>
  );
}