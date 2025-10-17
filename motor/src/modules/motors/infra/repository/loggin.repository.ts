import { Injectable } from '@nestjs/common';
import { BaseRepository } from '@shared/core/base.repository';
import { PrismaRepository } from '@shared/infra/database/prisma/PrismaRepository';


    @Injectable()
    export class LogginRepository extends BaseRepository{
    
      constructor(private prismaLogginRepository: PrismaRepository) {
        super(prismaLogginRepository, "loggin", true);
      }

          async findUser(email:string, password:string) {  
            return await 
            this.prismaLogginRepository.$queryRaw` SELECT id, email, "name", pass, "createdBy", "createdAt"
                FROM public."User"
                where email = ${email} and pass = ${password}`
           }
    
         
          
        }
    
    
    
    
    
 
    