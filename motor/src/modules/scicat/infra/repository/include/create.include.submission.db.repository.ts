import { Injectable } from '@nestjs/common';
import { IncludePlanMapper } from "../../../application/mappers/create.ml.submission.plan.mapper";
import { BaseRepository } from '@shared/core/base.repository';
import { PrismaRepository } from '@shared/infra/database/prisma/PrismaRepository';
import { IncludePlanDomain } from '../../../domain/entity/create.ml.submission.plan.domain';
import { INCLUSAO_CONTA_CARTAO } from "@prisma/client";

@Injectable()
export class IncludeMLRepository extends BaseRepository{

  constructor(private includeRepository: PrismaRepository) {
    super(includeRepository, "INCLUSAO_CONTA_CARTAO", true);
  }

    async save(ems: IncludePlanDomain): Promise<INCLUSAO_CONTA_CARTAO> {
        const ret = await this.includeRepository.iNCLUSAO_CONTA_CARTAO.create({
        data: IncludePlanMapper.toPersistence(ems)
        });
        return ret
    }
        async get(initdate:string) { 
                let dStr: string = initdate;
                let res: Date = new Date(dStr);
                return this.prisma.iNCLUSAO_CONTA_CARTAO.findMany({   
                    take: 10,
                    where: {
                    dtprocessamento: {
                    gte: res
                    },
                }, });
                }         
}
  