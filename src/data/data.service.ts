import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Response } from 'express';

import { CreateDatumDto } from './dto/create-datum.dto';
import { Datum } from './entities/datum.entity';

@Injectable()
export class DataService {
  constructor(
    @InjectRepository(Datum)
    private readonly dataRepository: Repository<Datum>,

    private readonly dataSource: DataSource,
  ) {}

  async create(createDatumDto: CreateDatumDto) {
    const data = this.dataRepository.create(createDatumDto);

    return await this.dataRepository.save(data);
  }

  async findAll() {
    return await this.dataRepository.find();
  }

  async streamData(res: Response) {
    const queryRunner = this.dataSource.createQueryRunner();

    await queryRunner.connect();

    const stream = await queryRunner.stream('SELECT * FROM datum');

    res.setHeader('Content-Type', 'application/json');

    stream.on('data', (row) => {
      res.write(JSON.stringify(row) + '\n');
    });

    stream.on('end', async () => {
      await queryRunner.release();

      res.end();
    });

    stream.on('error', async (err) => {
      console.error(err);

      await queryRunner.release();

      res.status(500).end();
    });
  }
}