import { Module } from '@nestjs/common';
import { DbModule } from './db/db.module';
import { OrganizationsModule } from './modules/organizations/organizations.module';
import { DepartmentsModule } from './modules/departments/departments.module';
import { PositionsModule } from './modules/positions/positions.module';

@Module({
  imports: [
    DbModule,
    OrganizationsModule,
    DepartmentsModule,
    PositionsModule,
 ],
})
export class AppModule {}
