import DetailsText from "@/components/ui/detailsText";

type Props = {
  attribution: string;
};

export default function ReviewAttribution({ attribution }: Props) {
  return <DetailsText>{`(${attribution})`}</DetailsText>;
}
