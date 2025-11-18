import {defineConfig} from "sanity";
import {structureTool} from "sanity/structure";

const config = defineConfig({
  projectId: "j84xlxkl",
  dataset: "production",
  title: "The Fiction Of Relationships",
  apiVersion: "17-11-2025",
  basePath: "/admin",
  plugins: [structureTool()],
});

export default config;