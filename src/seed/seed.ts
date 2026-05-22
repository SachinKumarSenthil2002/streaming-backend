import { NestFactory } from '@nestjs/core';
import { faker } from '@faker-js/faker';
import { AppModule } from '../app.module';
import { DataService } from '../data/data.service';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);

  const dataService = app.get(DataService);

  for (let i = 0; i < 10000; i++) {
    await dataService.create({
      name: faker.person.fullName(),
      email: faker.internet.email(),
      city: faker.location.city(),
    });
  }

  console.log('Seeding completed');

  await app.close();
}

bootstrap();