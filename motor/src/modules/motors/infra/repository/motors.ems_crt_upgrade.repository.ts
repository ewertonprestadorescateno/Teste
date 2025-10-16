import { Injectable } from '@nestjs/common';
import { EmsCrtUpgradeMotorMapper } from "../../application/mappers/motor.ems_crt_upgrade.mapper";
import { BaseRepository } from '@shared/core/base.repository';
import { PrismaRepository } from '@shared/infra/database/prisma/PrismaRepository';
import { EmsCrtUpgradeDomain } from '../../domain/entity/motor.ems_crt_upgrade.domain';
import { EMS_CRT_UPGRADE } from "@prisma/client";
import { format } from 'date-fns';

@Injectable()
export class EmsCrtUpgradeRepository extends BaseRepository{

  constructor(private emsCrtUpgradeRepository: PrismaRepository) {
    super(emsCrtUpgradeRepository, "emsCrtUpgrade", true);
  }

  async save(ems: EmsCrtUpgradeDomain): Promise<EMS_CRT_UPGRADE> {
    const ret = await this.emsCrtUpgradeRepository.eMS_CRT_UPGRADE.create({
      data: EmsCrtUpgradeMotorMapper.toPersistence(ems)
    });
    return ret
  }

  async getUpgrade() { 
    let end = new Date();
    let ini = new Date();
    ini.setDate(ini.getDate()-75)
    end.setDate(end.getDate()+1)  
    
    let dateini = new Date(format(ini,"yyyy-MM-dd"))
    let datefin = new Date(format(end,"yyyy-MM-dd"))   
    
   return this.prisma.eMS_CRT_UPGRADE.findMany({
       where: {
        dtprocessamento: {
        gte: new Date(dateini).toISOString(),
        lte: new Date(datefin).toISOString(),              
    },
    entrega:{in:["Emb. VISA/Mastercard                    ","Envio  pelo  Correio                    "]},
   
    }, });
    }  

    async getApp() {     
    
      let end = new Date();
      let ini = new Date();
      ini.setDate(ini.getDate()-5) 
      end.setDate(end.getDate()+1)   
      
      let dateini = new Date(format(ini,"yyyy-MM-dd"))
      let datefin = new Date(format(end,"yyyy-MM-dd")) 

      return this.prisma.eMS_CRT_APP.findMany({
   
        where: {
          dtprocessamento: {
          gte: new Date(dateini).toISOString(),
          lte: new Date(datefin).toISOString(),              
      },
      entrega:{in:["Emb. VISA/Mastercard                    ","Envio  pelo  Correio                    "]},
     
      }, });
      }  

      async getInclude() {   
        
        let end = new Date();
        let ini = new Date();
        ini.setDate(ini.getDate()-5)  
        end.setDate(end.getDate()+1)  
        
        let dateini = new Date(format(ini,"yyyy-MM-dd"))
        let datefin = new Date(format(end,"yyyy-MM-dd"))
        
       
        return this.prisma.iNCLUSAO_CONTA_CARTAO.findMany({
          where: {
                dtprocessamento: {
                  gte: new Date(dateini).toISOString(),
                  lte: new Date(datefin).toISOString(),              
              },
              entrega:{in:["Emb. VISA/Mastercard                    ","Envio  pelo  Correio                    "]},
             
          },
         },
        );
        }  

      async getAdd() {     
    
      let end = new Date();
      let ini = new Date();
      ini.setDate(ini.getDate()-5)  
      end.setDate(end.getDate()+1)  
      
      let dateini = new Date(format(ini,"yyyy-MM-dd"))
      let datefin = new Date(format(end,"yyyy-MM-dd")) 
          console.log(dateini)
          console.log(datefin)


          return this.prisma.eMS_CRT_INCLUSAO_ADICIONAL.findMany({
            where: {
              dtprocessamento: {
                gte: new Date(dateini).toISOString(),
                lte: new Date(datefin).toISOString(),              
            },
            entrega:{in:["Emb. VISA/Mastercard                    ","Envio  pelo  Correio                    "]},
           
        }, });
          }
      }
