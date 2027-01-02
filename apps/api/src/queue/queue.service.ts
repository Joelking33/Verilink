import { Injectable, OnModuleDestroy } from "@nestjs/common";
import { Queue } from "bullmq";
import { Redis } from "ioredis";

@Injectable()
export class QueueService implements OnModuleDestroy {
  private readonly redis: Redis;
  private readonly scanQueue: Queue;

  constructor() {
    this.redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379", {
      maxRetriesPerRequest: null,
    });
    this.scanQueue = new Queue("verilink-scans", { connection: this.redis });
  }

  enqueueScan(data: {
    scanId: string;
    scanType: "link" | "video" | "audio";
  }): Promise<unknown> {
    return this.scanQueue.add("process-scan", data, {
      removeOnComplete: 100,
      removeOnFail: 50,
      attempts: 3,
      backoff: { type: "exponential", delay: 5000 },
    });
  }

  async onModuleDestroy() {
    await this.scanQueue.close();
    await this.redis.quit();
  }
}
