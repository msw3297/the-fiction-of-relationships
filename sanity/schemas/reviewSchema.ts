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
      options: {source: "title"}
    },
    {
      name: "image",
      title: "Image",
      type: "image",
      options: {hotspot: true},
      fields: [
        {
          name: "alt",
          title: "Alt",
          type: "string"
        } 
      ]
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
    }
  ]
}

export default reviewSchema;