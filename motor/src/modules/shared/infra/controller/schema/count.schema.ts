import { ApiProperty } from "@nestjs/swagger";

export class CountSchema {
  @ApiProperty({
    type: Number,
  })
  count: string;
}
