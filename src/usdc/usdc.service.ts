import { Injectable } from '@nestjs/common';
import { ethers, EventLog } from 'ethers';
import * as dotenv from 'dotenv';
dotenv.config();

@Injectable()
export class UsdcService {
  private provider: ethers.JsonRpcProvider;
  private usdcAddress = '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48'; // USDC mainnet

  private usdcAbi = [
    'event Transfer(address indexed from, address indexed to, uint256 value)',
  ];

  constructor() {
    const url = this.getUrl();
    console.log(url);
    this.provider = new ethers.JsonRpcProvider(url);
  }

  async getTransfers(blockNumber: number) {
    const contract = new ethers.Contract(
      this.usdcAddress,
      this.usdcAbi,
      this.provider,
    );

    const filter = contract.filters.Transfer();
    const events = await contract.queryFilter(filter, blockNumber, blockNumber);

    return events.map((event) => ({
      from: (event as EventLog).args?.from,
      to: (event as EventLog).args?.to,
      value: Number((event as EventLog).args?.value) / 1e6, // USDC ma 6 miejsc po przecinku
      txHash: event.transactionHash,
    }));
  }

  private getUrl() {
    if (!process.env.RPC_URL || !process.env.RPC_API_KEY) {
      throw new Error('RPC_URL or RPC_API_KEY is not set');
    }

    return `${process.env.RPC_URL}/${process.env.RPC_API_KEY}`;
  }
}
