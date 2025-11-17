import { Module } from '@nestjs/common';
import { UsdcController } from './usdc.controller';
import { UsdcService } from './usdc.service';
import { ethers } from 'ethers';

@Module({
  controllers: [UsdcController],
  providers: [
    UsdcService,
    {
      provide: ethers.Contract,
      useValue: new ethers.Contract(
        '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
        [
          'event Transfer(address indexed from, address indexed to, uint256 value)',
        ],
        new ethers.JsonRpcProvider(UsdcService.getUrl()),
      ),
    },
  ],
})
export class UsdcModule {}
