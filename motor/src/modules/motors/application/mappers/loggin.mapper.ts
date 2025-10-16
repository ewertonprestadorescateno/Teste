import { Prisma, loggin } from "@prisma/client";
import {
  LogginDomain,
  LogginProps
} from "../../domain/entity/loggin.domain";

export class LogginMapper {

    static toDomain(
      dbEvent: loggin,
    ): LogginDomain {
      const LogginProps: LogginProps = {
        
        user: dbEvent.user,
        email: dbEvent.email,
        token: dbEvent.token,
        pageCode: dbEvent.pageCode,  
        processName: dbEvent.processName,        
        logged: dbEvent.logged,
        accessAt: dbEvent.accessAt,  
        accessEnd: dbEvent.accessEnd, 
             
    }
  return LogginDomain.create(LogginProps)
}
 
static toPersistence(
    ems: LogginDomain,
  ): Prisma.logginUncheckedCreateInput {
 
        return{
            user: ems.user,
            email: ems.email,
            token: ems.token,
            pageCode: ems.pageCode,  
            processName: ems.processName,        
            logged: ems.logged,
            accessAt: ems.accessAt,  
            accessEnd: ems.accessEnd,

    } as unknown as Prisma.logginUncheckedCreateInput;
}
}