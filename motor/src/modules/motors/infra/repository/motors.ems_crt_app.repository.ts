import { Injectable } from '@nestjs/common';
import { EmsCrtAppMotorMapper } from "../../application/mappers/motor.ems_crt_app.mapper";
import { BaseRepository } from '@shared/core/base.repository';
import { PrismaRepository } from '@shared/infra/database/prisma/PrismaRepository';
import { EmsCrtAppDomain } from '../../domain/entity/motor.ems_crt_app.domain';
import { EMS_CRT_APP } from "@prisma/client";

@Injectable()
export class EmsCrtAppRepository extends BaseRepository{

  constructor(private emsCrtAppRepository: PrismaRepository) {
    super(emsCrtAppRepository, "emsCrtApp", true);
  }

  async save(ems: EmsCrtAppDomain): Promise<EMS_CRT_APP> {
    const ret = await this.emsCrtAppRepository.eMS_CRT_APP.create({
      data: EmsCrtAppMotorMapper.toPersistence(ems)
    });
    return ret
  }
}
  