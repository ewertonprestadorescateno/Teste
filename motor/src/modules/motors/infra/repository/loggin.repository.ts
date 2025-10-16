import { Injectable } from '@nestjs/common';
import { loggin } from '@prisma/client';
import { BaseRepository } from '@shared/core/base.repository';
import { PrismaRepository } from '@shared/infra/database/prisma/PrismaRepository';

import { LogginMapper } from '../../application/mappers/loggin.mapper';
import { LogginDomain } from '../../domain/entity/loggin.domain';


@Injectable()
export class LogginRepository extends BaseRepository{

    constructor(private prismaLogginRepository: PrismaRepository) {
        super(prismaLogginRepository, "loggin", true);
      }

      async save(ems: LogginDomain): Promise<loggin> {
        const ret = await this.prismaLogginRepository.loggin.create({
          data: LogginMapper.toPersistence(ems)
        });
        return ret
      }
      
      async update(logginId: number, logginSystem:LogginDomain ): Promise<any> {

        const jobPersistence = LogginMapper.toPersistence(logginSystem);
      
        const result = await this.prisma.loggin.update({
          where: {
            id: logginId,
          },
          data: jobPersistence,
        });
        return result;
      }
     
      async findLoggin(logginId:number) {  
        return this.prisma.loggin.findMany({
          where: {
            id: logginId
          }, });
        }
        async findUser(userId:string) {  
          return this.prisma.user.findMany({
            where: {
              name: userId
            }, });
          }        
        

    }



    
    
 
    