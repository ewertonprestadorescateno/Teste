import { Injectable } from '@nestjs/common';
import { BaseRepository } from '@shared/core/base.repository';
import { PrismaRepository } from '@shared/infra/database/prisma/PrismaRepository';
import { EmsCrtUpgradeMotorMapper } from '../../application/mappers/motor.ems_crt_upgrade.mapper';
import { EmsCrtUpgradeDomain } from '../../domain/entity/motor.ems_crt_upgrade.domain';



@Injectable()
export class InvoiceRepository extends BaseRepository{

    constructor(private prismaInvoiceRepository: PrismaRepository) {
        super(prismaInvoiceRepository, "invoice", true);
      }
      async update(upgradeId: string, upgrade:EmsCrtUpgradeDomain ): Promise<any> {
        const jobPersistence = EmsCrtUpgradeMotorMapper.toPersistence(upgrade);
        const result = await this.prisma.eMS_CRT_UPGRADE.update({
          where: {
            id: parseInt(upgradeId),
          },
          data: jobPersistence,
        });
        return result;
      }
   
      async findDashUpgrade() {  
        return await 
        this.prismaInvoiceRepository.$queryRaw` SELECT cartao, nrcontacartao, total FROM "score_sistema" 
        where tipoarquivo = 'upgrade' 
        and parametrizado = 'S'
        ORDER BY "score_sistema".total DESC limit 10 `
       }

       async findDashApp() {  
        return await 
        this.prismaInvoiceRepository.$queryRaw` SELECT cartao, nrcontacartao, total FROM "score_sistema" 
        where tipoarquivo = 'app' 
        and parametrizado = 'S'
        ORDER BY "score_sistema".total DESC limit 10 `
       }

       async findDashAddInclude() {  
        return await 
        this.prismaInvoiceRepository.$queryRaw` SELECT cartao, nrcontacartao, total FROM "score_sistema" 
        where tipoarquivo = 'include' 
        and parametrizado = 'S'
        ORDER BY "score_sistema".total DESC limit 10 `
       }       

      async findDashBankAccount() {  
        return await 
        this.prismaInvoiceRepository.$queryRaw` SELECT cartao, nrcontacartao, total FROM "score_sistema" 
        where tipoarquivo = 'add' 
        and parametrizado = 'S'
        ORDER BY "score_sistema".total DESC limit 10 `
       }

      
    }



    
    
 
    