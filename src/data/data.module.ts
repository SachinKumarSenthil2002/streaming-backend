import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataController } from './data.controller';
import { DataService } from './data.service';
import { Datum } from './entities/datum.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Datum])],
  controllers: [DataController],
  providers: [DataService],
})
export class DataModule {}