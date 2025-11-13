import { Redis } from "ioredis";
import dotenv from "dotenv";
dotenv.config();

export const redisConnection = {
  host: process.env.REDIS_HOST || "redis-19751.c301.ap-south-1-1.ec2.cloud.redislabs.com",
  port: process.env.REDIS_PORT || 19751,
  username: "default",
  password: process.env.REDIS_PASSWORD || "Acac78itw6UC9af0W4KKypOX9pW6hLhH",

  // REQUIRED BY BULLMQ:
  maxRetriesPerRequest: null,
  enableReadyCheck: false,
};
