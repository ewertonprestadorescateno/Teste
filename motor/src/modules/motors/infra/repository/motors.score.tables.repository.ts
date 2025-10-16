import { Injectable } from '@nestjs/common';
import { BaseRepository } from '@shared/core/base.repository';
import { PrismaRepository } from '@shared/infra/database/prisma/PrismaRepository';

@Injectable()
export class ScoreTablesRepository extends BaseRepository{

  constructor(private prismaScoreTablesRepository: PrismaRepository) {
    super(prismaScoreTablesRepository, "scoreTables", true);
  }
 
  async findCorreios(cep:string) {  
  return await this.prismaScoreTablesRepository.$queryRaw`SELECT cepinicial from "RESTRICOESCORREIOS" where
  ${cep} between "RESTRICOESCORREIOS".strcepini and "RESTRICOESCORREIOS".strcepfim`
  }
  async findFavelas(cep:string) {  
    return await this.prismaScoreTablesRepository.$queryRaw`SELECT CEP from "REGIOESFAVELAS" where "REGIOESFAVELAS".strcep = ${cep}`
    }
    async findMunicipiosBiFronteira(cep:string) {  
      return await this.prismaScoreTablesRepository.$queryRaw`SELECT CEP from "MUNICIPIOSBIFRONTEIRA" where "MUNICIPIOSBIFRONTEIRA".strcep = ${cep}`
      }
      async findMunicipiosFronteira(cep:string) {  
        return await this.prismaScoreTablesRepository.$queryRaw`SELECT CEP from "MUNICIPIOSFRONTEIRA" where "MUNICIPIOSFRONTEIRA".strcep = ${cep}`
        }  
        async findRodoviarias(cep:string) {  
          return await this.prismaScoreTablesRepository.$queryRaw`SELECT CEP from "REGIOESRODOVIARIAS" where "REGIOESRODOVIARIAS".strcep = ${cep}`
          }
          async findAeropostos(cep:string) {  
            return await this.prismaScoreTablesRepository.$queryRaw`SELECT CEP from "REGIOESAEROPORTOS" where "REGIOESAEROPORTOS".strcep = ${cep}`
            } 
            async findPortos(cep:string) {  
              return await this.prismaScoreTablesRepository.$queryRaw`SELECT CEP from "REGIOESPORTOS" where "REGIOESPORTOS".strcep = ${cep}`
              }   
              async findCidadesLista(cidade:string) { 

                return await this.prismaScoreTablesRepository.$queryRaw`SELECT CIDADE from cidades_lista_negra where cidade = ${cidade.trim()}`
                }    
 
}