import { Injectable } from '@nestjs/common';
import { BaseRepository } from '@shared/core/base.repository';
import { PrismaRepository } from '@shared/infra/database/prisma/PrismaRepository';

@Injectable()
export class CreateScoreRepository extends BaseRepository{

  constructor(private prismaRepository: PrismaRepository) {
    super(prismaRepository, "score", true);
  }
 
  async findFavelas(cep:string) {  
    {     
        return this.prisma.rEGIOESFAVELAS.findMany({   
            take:10,
            where: {strcep: cep}})  
    }}
  
    async findCorreios(cep:string) {               
      return await this.prismaRepository.$queryRaw`SELECT cepinicial from "RESTRICOESCORREIOS" where
      ${cep} between "RESTRICOESCORREIOS".strcepini and "RESTRICOESCORREIOS".strcepfim`

      
    }   
    
    async findMunicipiosBiFronteira(cep:string) {               
      return this.prisma.mUNICIPIOSBIFRONTEIRA.findMany({   
              where: {strcep: cep}})  
  }
    
    async findMunicipiosFronteira(cep:string) {               
      return this.prisma.mUNICIPIOSFRONTEIRA.findMany({   
          where: {strcep: cep}})  
    }

    async findRodoviarias(cep:string) {               
      return this.prisma.rEGIOESRODOVIARIAS.findMany({   
          where: {strcep: cep}})  
    }

    async findAeroportos(cep:string) {               
      return this.prisma.rEGIOESAEROPORTOS.findMany({   
          where: {strcep: cep}})  
    }

    async findPortos(cep:string) {               
      return this.prisma.rEGIOESPORTOS.findMany({   
          where: {strcep: cep}})  
    }

  }


 