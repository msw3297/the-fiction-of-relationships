import { PortableTextBlock } from "next-sanity";

export type Review = {
  _id: string;
  _createdAt: Date;
  title: string;
  author: string;
  slug: string;
  image: string;
  content: PortableTextBlock[];
  attribution: string;
}