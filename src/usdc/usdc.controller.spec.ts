import { Test, TestingModule } from '@nestjs/testing';
import { UsdcController } from './usdc.controller';

describe('UsdcController', () => {
  let controller: UsdcController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsdcController],
    }).compile();

    controller = module.get<UsdcController>(UsdcController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
