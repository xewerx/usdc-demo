import { Module } from '@nestjs/common';
import { UsdcModule } from './usdc/usdc.module';

@Module({
  imports: [UsdcModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
