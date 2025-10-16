import { ApiOkResponse, getSchemaPath } from "@nestjs/swagger";

import { applyDecorators } from "@nestjs/common";

export const OpenApiPaginationResponse = (model: any) => {
  return applyDecorators(
    ApiOkResponse({
      schema: {
        type: "object",
        properties: {
          items: {
            type: "array",
            description: "The array of items on the response",
            items: {
              $ref: getSchemaPath(model),
            },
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
      },
    })
  );
};
