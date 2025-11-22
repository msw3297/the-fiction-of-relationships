import { createClient, groq } from "next-sanity";
import {client} from "./sanityClient";
import { Review } from "../types/review";

export async function getReviews() {
  try {
    const reviews = await client.fetch(
      groq`*[_type == "review"]{
        _id,
        _createdAt,
        title,
        author,
        "slug": slug.current,
        "image": image.asset->url,
        content,
        attribution
      }`
    );

    return reviews;
  } catch (err) {
    console.error("Sanity fetch error: ", err);
    return [];
  }
}

export async function getReviewBySlug(slug: string): Promise<Review | null> {
  try {
    const review: Review | null = await client.fetch<Review | null>(
      groq`*[_type == "review" && slug.current == $slug][0]{
        _id,
        _createdAt,
        title,
        author,
        "slug": slug.current,
        "image": image.asset->url,
        content,
        attribution
      }`,
      {slug}
    );

    return review;
  } catch (err) {
    console.error("Sanity error fetching review by slug: ", err);
    return null;
  }
}