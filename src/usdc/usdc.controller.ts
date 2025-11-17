import { BadRequestException, Controller, Get, Param } from '@nestjs/common';
import { UsdcService } from './usdc.service';

@Controller('usdc-transfers')
export class UsdcController {
  constructor(private readonly usdcService: UsdcService) {}

  @Get(':blockNumber')
  async getTransfers(@Param('blockNumber') blockNumber: string) {
    const num = parseInt(blockNumber, 10);
    if (!num) {
      throw new BadRequestException('Block number must be a number');
    }

    return await this.usdcService.getTransfers(num);
  }
}
