import { Entity } from "@shared/domain/Entity";
import { ApiProperty } from "@nestjs/swagger";
import { UniqueEntityID } from "@shared/domain/UniqueEntityID";


export interface InvoicesProps {
    id?: UniqueEntityID;
    customer_id: string;
    amount: number;
    status?: string;
    date?: Date;  
   
  }

  export class InvoiceDomain extends Entity<InvoicesProps> {
    headerLayout: string[];
    private constructor(props: InvoicesProps, id?: string) {
      super(props, id);
    }


    static create(props: InvoicesProps, id?: string) {
        return new InvoiceDomain(props, id);
      }

      @ApiProperty()
      get name(): string {
    return this.props.customer_id;
  }

     @ApiProperty()
     get email(): string {
    return this.props.status;
  }

  @ApiProperty()
  get image_url(): Date {
 return this.props.date;
}

@ApiProperty()
get amount(): number {
return this.props.amount;
}


}