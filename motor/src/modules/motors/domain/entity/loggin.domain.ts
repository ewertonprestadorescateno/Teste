import { Entity } from "@shared/domain/Entity";
import { ApiProperty } from "@nestjs/swagger";
import { UniqueEntityID } from "@shared/domain/UniqueEntityID";


export interface LogginProps {
  id?: UniqueEntityID;
  user:  string
  email:	string
  token: string
  pageCode: number
  processName: string
  logged: boolean
  accessAt:  Date,
  accessEnd:  Date, 
   
  }
  export class LogginDomain extends Entity<LogginProps> {
    headerLayout: string[];
    private constructor(props: LogginProps, id?: string) {
      super(props, id);
    }


    static create(props: LogginProps, id?: string) {
        return new LogginDomain(props, id);
      }

      @ApiProperty()
      get user(): string {
         return this.props.user;
  }

     @ApiProperty()
     get email(): string {
        return this.props.email;
  }

    @ApiProperty()
    get accessAt(): Date {
    return this.props.accessAt;
    }

    @ApiProperty()
    get accessEnd(): Date {
    return this.props.accessEnd;
    }

    @ApiProperty()
    get pageCode(): number {
    return this.props.pageCode;
    }
    
    @ApiProperty()
    get logged(): boolean {
    return this.props.logged;
    }

    @ApiProperty()
    get processName(): string {
    return this.props.processName;
    }

    @ApiProperty()
    get token(): string {
    return this.props.token;
    }

   
}