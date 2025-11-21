import Filters from "./filters";
import PageTitle from "../pageTitle";
import BodyText from "../bodyText";

export default function ReviewsHeader() {
  return (
    <div
      className="
        h-20
        flex flex-col justify-between
      "
    >
      <PageTitle>Reviews</PageTitle>
      <BodyText>Search</BodyText>
    </div>
  );
}