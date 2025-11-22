import { createClient } from "next-sanity";

export const client = createClient({
  projectId: "j84xlxkl",
  dataset: "production",
  apiVersion: "2025-11-17",
  useCdn: false,
  token: process.env.SANITY_READ_TOKEN
});