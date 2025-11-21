import { createClient, groq } from "next-sanity";

export async function getReviews() {
  const client = createClient({
    projectId: "j84xlxkl",
    dataset: "production",
    apiVersion: "2025-11-17",
    useCdn: false,
    token: process.env.SANITY_READ_TOKEN
  });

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

export async function getReviewBySlug() {
  
}