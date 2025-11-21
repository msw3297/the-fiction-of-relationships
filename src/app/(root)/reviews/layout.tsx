import LargeDivider from "@/components/largeDivider"
import ReviewsHeader from "@/components/reviews/reviewsHeader"

export default function ReviewsLayout(
  {children}: Readonly<{children: React.ReactNode;}>
) {
  return (
    <div 
      className="
        flex flex-1 flex-col gap-4
      "
    >
      <ReviewsHeader />
      <LargeDivider />
      {children}
    </div>
  );
}