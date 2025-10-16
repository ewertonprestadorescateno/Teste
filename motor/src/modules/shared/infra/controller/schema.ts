export const PaginateResponseSchema = {
  type: "object",
  properties: {
    items: {
      type: "array",
      description: "The array of items on the response",
    },
    meta: {
      type: "object",
      description: "The pagination request metadata",
      properties: {
        itemCount: {
          type: "number",
          description: "the total numbers of returned items",
        },
        totalItems: {
          type: "number",
          description: "the total number of items with the current query",
        },
        itemsPerPage: {
          type: "number",
          description:
            "the number of items returned per page with the current filters",
        },
        totalPages: {
          type: "number",
          description:
            "the total number of pages considering the current configuration",
        },
        currentPage: {
          type: "number",
          description: "The current requested page",
        },
      },
    },
  },
};

export const PaginateRelationsSchema = {
  type: "object",
  properties: {
    where: {
      type: "object",
      description: "the filter query for the request",
    },
    select: {
      type: "object",
      description:
        "the properties that are supposed to be loaded into the request",
    },
    include: {
      type: "object",
      description: "The relations to be included on the request",
    },
    orderBy: {
      type: "object",
      description: "the order query clause to be executed",
    },
  },
};
