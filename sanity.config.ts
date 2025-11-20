import {defineConfig} from "sanity";
import {structureTool} from "sanity/structure";
import reviewSchema from "./sanity/schemas/reviewSchema";

const config = defineConfig({
  projectId: "j84xlxkl",
  dataset: "production",
  title: "The Fiction Of Relationships",
  apiVersion: "2025-11-17",
  basePath: "/admin",
  plugins: [structureTool()],
  schema: {types: [reviewSchema]}
});

export default config;