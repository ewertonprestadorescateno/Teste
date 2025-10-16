import { Injectable } from '@nestjs/common';
import { IncludePlanMapper } from "../../../application/mappers/create.ml.submission.plan.mapper";
import { BaseRepository } from '@shared/core/base.repository';
import { PrismaRepository } from '@shared/infra/database/prisma/PrismaRepository';

@Injectable()
export class IncludePlanRepository extends BaseRepository{

  constructor(private prismaRepository: PrismaRepository) {
    super(prismaRepository, "scoreTables", true);
  }
  async findCorreios(cep:string) {  
  return await this.prismaRepository.$queryRaw`SELECT cepinicial from "RESTRICOESCORREIOS" where
  ${cep} between "RESTRICOESCORREIOS".strcepini and "RESTRICOESCORREIOS".strcepfim`
  }
  async findFavelas(cep:string) {  
    return await this.prismaRepository.$queryRaw`SELECT CEP from "REGIOESFAVELAS" where "REGIOESFAVELAS".strcep = ${cep}`
    }
    async findMunicipiosBiFronteira(cep:string) {  
      return await this.prismaRepository.$queryRaw`SELECT CEP from "MUNICIPIOSBIFRONTEIRA" where "MUNICIPIOSBIFRONTEIRA".strcep = ${cep}`
      }
      async findMunicipiosFronteira(cep:string) {  
        return await this.prismaRepository.$queryRaw`SELECT CEP from "MUNICIPIOSFRONTEIRA" where "MUNICIPIOSFRONTEIRA".strcep = ${cep}`
        }  
        async findRodoviarias(cep:string) {  
          return await this.prismaRepository.$queryRaw`SELECT CEP from "REGIOESRODOVIARIAS" where "REGIOESRODOVIARIAS".strcep = ${cep}`
          }
          async findAeropostos(cep:string) {  
            return await this.prismaRepository.$queryRaw`SELECT CEP from "REGIOESAEROPORTOS" where "REGIOESAEROPORTOS".strcep = ${cep}`
            } 
            async findPortos(cep:string) {  
              return await this.prismaRepository.$queryRaw`SELECT CEP from "REGIOESPORTOS" where "REGIOESPORTOS".strcep = ${cep}`
              }   
 
}