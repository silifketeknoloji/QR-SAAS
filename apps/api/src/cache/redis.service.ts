import { Injectable, Logger, OnModuleDestroy } from '@nestjs/common';
import Redis from 'ioredis';

@Injectable()
export class RedisService implements OnModuleDestroy {
  private readonly client: Redis | null;
  private readonly logger = new Logger(RedisService.name);
  private readonly enabled: boolean;

  constructor() {
    const redisUrl = process.env.REDIS_URL;
    if (redisUrl) {
      this.enabled = true;
      this.client = new Redis(redisUrl, {
        maxRetriesPerRequest: 3,
        retryStrategy: (times) => Math.min(times * 50, 2000),
        lazyConnect: true,
      });
      this.client.connect().catch((err) => {
        this.logger.warn(`Redis connection failed: ${err.message}. Cache disabled.`);
      });
    } else {
      this.enabled = false;
      this.client = null;
      this.logger.warn('REDIS_URL not set. Running without cache.');
    }
  }

  async onModuleDestroy() {
    if (this.client) {
      await this.client.quit();
    }
  }

  getClient(): Redis | null {
    return this.client;
  }

  async get(key: string): Promise<string | null> {
    if (!this.client) return null;
    try { return await this.client.get(key); } catch { return null; }
  }

  async set(key: string, value: string, ttlSeconds?: number): Promise<void> {
    if (!this.client) return;
    try {
      if (ttlSeconds) {
        await this.client.setex(key, ttlSeconds, value);
      } else {
        await this.client.set(key, value);
      }
    } catch {}
  }

  async getJson<T>(key: string): Promise<T | null> {
    const value = await this.get(key);
    if (!value) return null;
    try { return JSON.parse(value) as T; } catch { return null; }
  }

  async setJson<T>(key: string, value: T, ttlSeconds?: number): Promise<void> {
    await this.set(key, JSON.stringify(value), ttlSeconds);
  }

  async del(key: string): Promise<void> {
    if (!this.client) return;
    try { await this.client.del(key); } catch {}
  }

  async delPattern(pattern: string): Promise<void> {
    if (!this.client) return;
    try {
      const keys = await this.client.keys(pattern);
      if (keys.length > 0) {
        await this.client.del(...keys);
      }
    } catch {}
  }

  async exists(key: string): Promise<boolean> {
    if (!this.client) return false;
    try { return (await this.client.exists(key)) === 1; } catch { return false; }
  }

  async incr(key: string): Promise<number> {
    if (!this.client) return 0;
    try { return await this.client.incr(key); } catch { return 0; }
  }

  async expire(key: string, ttlSeconds: number): Promise<void> {
    if (!this.client) return;
    try { await this.client.expire(key, ttlSeconds); } catch {}
  }
}
