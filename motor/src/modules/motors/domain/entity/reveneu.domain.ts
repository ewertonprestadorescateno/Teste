import { Entity } from "@shared/domain/Entity";
import { ApiProperty } from "@nestjs/swagger";
import { UniqueEntityID } from "@shared/domain/UniqueEntityID";


export interface ReveneuProps {
    id?: UniqueEntityID;
    month?: string;
    revenue?: string;
  }

  export class RevenueDomain extends Entity<ReveneuProps> {
    headerLayout: string[];
    private constructor(props: ReveneuProps, id?: string) {
      super(props, id);
    }


    static create(props: ReveneuProps, id?: string) {
        return new RevenueDomain(props, id);
      }

      @ApiProperty()
  get month(): string {
    return this.props.month;
  }

  @ApiProperty()
  get revenue(): string {
    return this.props.revenue;
  }


}