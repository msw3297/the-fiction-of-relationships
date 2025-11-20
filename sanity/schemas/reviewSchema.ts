const reviewSchema = {
  name: "review",
  title: "Reviews",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Title",
      type: "string"
    },
    {
      name: "author",
      title: "Author",
      type: "string"
    },
    {
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: (doc: Record<string, any>) => `${doc.title || ""} ${doc.author || ""}`
      }
    },
    {
      name: "image",
      title: "Image",
      type: "image",
      options: {hotspot: true},
    },
    {
      name: "content",
      title: "Content",
      type: "array",
      of: [{type: "block"}]
    },
    {
      name: "attribution",
      title: "Attribution",
      type: "string",
    },
  ]
}

export default reviewSchema;