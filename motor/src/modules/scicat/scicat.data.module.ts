import { Module } from '@nestjs/common';
import { IncludePlanController } from './infra/controller/create.ml.submission.plan.controller';
import { CreateCSVIncludeUseCase } from './application/usecases/include/create.include.submission.plan.usecase';
import { IncludePlanRepository } from './infra/repository/include/create.include.submission.plan.repository';

import { PrismaService } from '../prisma/prisma.service';
import { PrismaRepository } from '@shared/infra/database/prisma/PrismaRepository';
import { ReadFileService } from './infra/service/create.readfile.csv.service';
import { IncludeMLRepository } from './infra/repository/include/create.include.submission.db.repository';
import { ScoreUseCase } from './application/usecases/create.score.submission.db.usecase';
import { CreateScoreRepository } from './infra/repository/create.score.db.repository';


@Module({
  controllers: [IncludePlanController],
  providers:   [CreateCSVIncludeUseCase,PrismaService,IncludePlanRepository,PrismaRepository,
                ReadFileService,IncludeMLRepository,ScoreUseCase,CreateScoreRepository],
})
export class SciCatDataModule {}
