import { Test, TestingModule } from '@nestjs/testing';
import { UsdcController } from './usdc.controller';
import { mock } from 'jest-mock-extended';
import { UsdcService } from './usdc.service';
import { BadRequestException } from '@nestjs/common';

describe('UsdcController', () => {
  let controller: UsdcController;
  const mockUsdcService = mock<UsdcService>();

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsdcController],
      providers: [
        {
          provide: UsdcService,
          useValue: mockUsdcService,
        },
      ],
    }).compile();

    controller = module.get<UsdcController>(UsdcController);
  });

  it('should throw an error if the block number is not a number', async () => {
    await expect(() => controller.getTransfers('not a number')).rejects.toThrow(
      BadRequestException,
    );
  });

  it('should return the transfers for the given block number', async () => {
    const transfers = [
      {
        from: '0x1234567890123456789012345678901234567890',
        to: '0x1234567890123456789012345678901234567890',
        value: 1000000,
        txHash: '0x1234567890123456789012345678901234567890',
      },
    ];

    mockUsdcService.getTransfers.mockResolvedValue(transfers);

    const result = await controller.getTransfers('1000000');

    expect(result).toEqual(transfers);
  });
});
