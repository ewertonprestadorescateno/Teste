import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './modules/prisma/prisma.module';
import { MotorsDataModule } from './modules/motors/motors.data.module';
import { SciCatDataModule } from './modules/scicat/scicat.data.module';

@Module({
  imports: [PrismaModule, MotorsDataModule,SciCatDataModule],
  controllers: [AppController],
  providers: [AppService], // MotorsActivitiesRepository
})
export class AppModule {}
