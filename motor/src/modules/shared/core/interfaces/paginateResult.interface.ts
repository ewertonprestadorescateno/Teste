import { ApiProperty } from "@nestjs/swagger";
import { IPaginationMetadata } from "./paginationMetadata.interface";

export class IPaginateResult<T> {
  @ApiProperty()
  items: T[];
  @ApiProperty()
  meta: IPaginationMetadata;
}
