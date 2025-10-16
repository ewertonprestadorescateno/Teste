import { BaseRepository } from "./core/base.repository";
import { Module } from "@nestjs/common";
import { ParseDateIsoPipe } from "./infra/pipes/parseDateIso.pipe";
import { PrismaRepository } from "./infra/database/prisma/PrismaRepository";

@Module({
  imports: [],
  providers: [BaseRepository, PrismaRepository, ParseDateIsoPipe],
  exports: [PrismaRepository],
})
export class SharedModule {}
