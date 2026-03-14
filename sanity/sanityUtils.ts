import { groq } from "next-sanity";
import { client } from "./sanityClient";
import { Review } from "@/types/review";

export async function fetchReviewsPages(query: string, itemsPerPage: number) {
  try {
    const totalCount = groq`
      count(*[_type == "review" && (
        title match $searchPattern ||
        author match $searchPattern ||
        content match $searchPattern
      )])
    `;

    const searchParam = {
      searchPattern: `*${query}*`,
    };

    const count = await client.fetch<number>(totalCount, searchParam);

    const totalPages = Math.ceil(count / itemsPerPage);
    return totalPages;
  } catch (err) {
    console.error("Sanity fetch error: ", err);
    return 0;
  }
}

export async function getFilteredReviews(
  query: string,
  currentPage: number,
  itemsPerPage: number,
) {
  const offset = (currentPage - 1) * itemsPerPage;

  try {
    const reviewsQuery = groq`
      *[_type == "review" && (
        title match $searchPattern ||
        author match $searchPattern ||
        content match $searchPattern
      )]
      | order(_createdAt desc)
      [${offset}...${offset + itemsPerPage}] {
        _id,
        _createdAt,
        title,
        author,
        "slug": slug.current,
        "image": image.asset->url,
        content,
        attribution
      }
    `;

    const searchParam = { searchPattern: `*${query}*` };

    const reviews = await client.fetch<Review[]>(reviewsQuery, searchParam);

    return reviews;
  } catch (err) {
    console.error("Sanity fetch error: ", err);
    return [];
  }
}

export async function getRecentReviews(
  numberOfReviews: number,
): Promise<Review[]> {
  try {
    const reviews = await client.fetch<Review[]>(
      groq`*[_type == "review"] | order(_createdAt desc) [0...${numberOfReviews}] {
        _id,
        _createdAt,
        title,
        author,
        "slug": slug.current,
        "image": image.asset->url,
        content,
        attribution
      }`,
    );

    return reviews;
  } catch (err) {
    console.error("Sanity fetch error: ", err);
    return [];
  }
}

export async function searchReviews(query: string): Promise<Review[]> {
  if (!query) {
    return getReviews();
  }

  try {
    const searchResults: Review[] = await client.fetch(
      groq`*[_type == "review" && (title match $searchPattern || author match $searchPattern || content match $searchPattern)]{
        _id,
        _createdAt,
        title,
        author,
        "slug": slug.current,
        "image": image.asset->url,
        content,
        attribution
      }`,
      { searchPattern: `*${query}*` },
    );

    return searchResults;
  } catch (err) {
    console.error("Sanity search error:", err);
    return [];
  }
}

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
      }`,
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
      { slug },
    );

    console.log(slug);

    return review;
  } catch (err) {
    console.error("Sanity error fetching review by slug: ", err);
    return null;
  }
}
