import { ApiProperty } from "@nestjs/swagger";

class MetaAttributes {
  @ApiProperty()
  itemCount: number;

  @ApiProperty({
    description: "the total number of items for the requested search",
    type: Number,
  })
  totalItems: number;

  @ApiProperty({
    description: "the maximum number of items per page",
    type: Number,
  })
  itemsPerPage: number;

  @ApiProperty({
    description: "the total number of pages for the requested page/limit",
    type: Number,
  })
  totalPages: number;

  @ApiProperty({
    description: "the requested page number",
    type: Number,
    default: 1,
  })
  currentPage: number;
}

export class PaginationResponse<T> {
  @ApiProperty({
    description: "The list of requested items",
    type: "object",
    isArray: true,
  })
  items: T[];

  @ApiProperty({
    description: "The pagination data",
  })
  meta: MetaAttributes;
}
