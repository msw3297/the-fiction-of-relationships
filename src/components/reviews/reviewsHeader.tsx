import PageTitle from "../ui/pageTitle";
import Search from "./search";

export default function ReviewsHeader() {
  return (
    <div
      className="
        h-20
        flex flex-col justify-between
      "
    >
      <PageTitle>Reviews</PageTitle>
      <Search placeholder="Search reviews..." />
    </div>
  );
}
