import { Module } from '@nestjs/common';

import { AuthService } from './infra/services/auth.service';
import { AuthController } from './infra/controllers/auth.controller';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from './infra/validation/jwt.strategy';


import { MotorsActivitiesController } from './infra/controllers/motors.activities.controller';
import { ScoreSystemsController } from './infra/controllers/score.systems.controller';
import { PrismaService } from 'src/modules/prisma/prisma.service';
import { ScoreTablesUseCase } from './application/usecase/motors.scoretables.usecase';
import { EmsCrtUpgradeUsecase } from './application/usecase/motors.process.emscrtupgrade.usecase';
import { ScoreTablesRepository } from './infra/repository/motors.score.tables.repository';
import { PrismaRepository } from '@shared/infra/database/prisma/PrismaRepository';
import { ProcessMotorAppUseCase } from './application/usecase/motors.process.app.usecase';
import { ProcessMotorInclusdeUseCase } from './application/usecase/motors.process.include.usecase';
import { ProcessMotorUpgradeUseCase } from './application/usecase/motors.process.upgrade.usecase';
import { ProcessMotorAdditionalUseCase } from './application/usecase/motors.process.additional.usecase';
import { EmsCrtUpgradeRepository } from './infra/repository/motors.ems_crt_upgrade.repository';
import { EmsCrtAppRepository } from './infra/repository/motors.ems_crt_app.repository';
import { EmsCrtAppUsecase } from './application/usecase/motors.process.emscrtapp.usecase';
import { ScoreDBUseCase } from './application/usecase/score.db.usecase';

import { LogginRepository } from './infra/repository/loggin.repository';
import { InvoiceRepository } from './infra/repository/invoice_repository';
import { InvoiceUseCase } from './application/usecase/invoice.usecase';
import { ScoreSystemsUseCase } from './application/usecase/score.systems.usecase';
import { LogginUseCase } from './application/usecase/loggin.usecase';

import { ScoreSystemsRepository } from './infra/repository/score.systems.repository';


@Module({

  imports: [
    PassportModule,
    JwtModule.register({
      secret: 'SECRET_KEY', // Use an environment variable in production
      signOptions: { expiresIn: '1h' },
    }),
  ],

  controllers: [MotorsActivitiesController,ScoreSystemsController,AuthController],

  providers: [ AuthService, JwtStrategy, ScoreTablesUseCase, ProcessMotorAppUseCase,ProcessMotorInclusdeUseCase,
    EmsCrtAppUsecase, ScoreTablesRepository, ProcessMotorUpgradeUseCase,EmsCrtUpgradeRepository,
    EmsCrtAppRepository,ProcessMotorAdditionalUseCase, EmsCrtUpgradeUsecase, LogginUseCase,
    InvoiceRepository, InvoiceUseCase, PrismaService, LogginRepository,
    ScoreSystemsUseCase, ScoreSystemsRepository, PrismaRepository,ScoreDBUseCase],
})
export class MotorsDataModule {}
