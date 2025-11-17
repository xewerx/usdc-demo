import { Test, TestingModule } from '@nestjs/testing';
import { UsdcService } from './usdc.service';
import { mockDeep } from 'jest-mock-extended';
import { ethers, EventLog } from 'ethers';

describe('UsdcService', () => {
  const mockEthers = mockDeep<ethers.Contract>();

  let service: UsdcService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsdcService,
        {
          provide: ethers.Contract,
          useValue: mockEthers,
        },
      ],
    }).compile();

    service = module.get<UsdcService>(UsdcService);
  });

  it('should return empty array if no transfers are found', async () => {
    mockEthers.queryFilter.mockResolvedValue([]);
    const result = await service.getTransfers(1000000);
    expect(result).toEqual([]);
  });

  it('should return transfers if they are found', async () => {
    const transfers = [
      {
        args: {
          from: '0x1234567890123456789012345678901234567890',
          to: '0x1234567890123456789012345678901234567890',
          value: '1000000',
        },
        transactionHash: '0x1234567890123456789012345678901234567890',
      } as unknown as EventLog,
    ];

    mockEthers.queryFilter.mockResolvedValue(transfers);

    const result = await service.getTransfers(1000000);

    expect(mockEthers.filters.Transfer).toHaveBeenCalled();
    expect(mockEthers.queryFilter).toHaveBeenCalledWith(
      mockEthers.filters.Transfer(),
      1000000,
      1000000,
    );
    expect(result).toEqual([
      {
        from: '0x1234567890123456789012345678901234567890',
        to: '0x1234567890123456789012345678901234567890',
        value: 1,
        txHash: '0x1234567890123456789012345678901234567890',
      },
    ]);
  });
});
