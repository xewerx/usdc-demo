import { Injectable } from '@nestjs/common';
import { ethers, EventLog } from 'ethers';
import * as dotenv from 'dotenv';

dotenv.config();

// Stworzyć aplikację w nestjs z jednym endpointem, który przyjmuje numer bloku i zwraca wszystkie przesyły USDC,
// które wystąpiły w tym bloku na sieci Ethereum.

@Injectable()
export class UsdcService {
  constructor(private readonly contract: ethers.Contract) {}

  async getTransfers(blockNumber: number) {
    const filter = this.contract.filters.Transfer();
    const events = await this.contract.queryFilter(
      filter,
      blockNumber,
      blockNumber,
    );

    return events.map((event) => ({
      from: (event as EventLog).args?.from,
      to: (event as EventLog).args?.to,
      value: Number((event as EventLog).args?.value) / 1e6,
      txHash: event.transactionHash,
    }));
  }

  static getUrl() {
    if (!process.env.RPC_URL || !process.env.RPC_API_KEY) {
      throw new Error('RPC_URL or RPC_API_KEY is not set');
    }

    return `${process.env.RPC_URL}/${process.env.RPC_API_KEY}`;
  }
}
