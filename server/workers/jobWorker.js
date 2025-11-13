import dotenv from "dotenv";
dotenv.config();
import { connectDB } from "../config/db.js";
await connectDB("mongodb+srv://admin:admin@amancluster0.hxvb8xl.mongodb.net/scalableJobImporter-backend?retryWrites=true&w=majority&appName=AmanCluster0");

import { Worker } from 'bullmq';
import { redisConnection } from '../config/redis.js';
import Job from '../models/Job.js';
import ImportLog from '../models/ImportLog.js';

const worker = new Worker('job-import-queue', async (job) => {
  const { jobs, sourceUrl, fileName } = job.data;
  let stats = { totalFetched: jobs.length, totalImported: 0, newJobs: 0, updatedJobs: 0, failedJobs: 0, failedReasons: [] };

  // console.log("Job data:", job.data);

  for (const item of jobs) {
    try {
      const doc = {
        jobId: item.id,
        title: item.title,
        company: item["job_listing:company"] || "Unknown",
        location: item["job_listing:location"] || "Not specified",
        jobType: item["job_listing:job_type"] || "N/A",
        link: item.link,
        description: item.description,
        content: item["content:encoded"],
        imageUrl: item["media:content"]?.url || null,
        pubDate: new Date(item.pubDate),
      };

      const existing = await Job.findOne({ jobId: item.id });
      if (!existing) {
        await Job.create(doc);
        stats.newJobs++;
      } else {
        await Job.updateOne({ jobId: item.id }, { $set: doc });
        stats.updatedJobs++;
      }
      stats.totalImported++;
    } catch (err) {
      stats.failedJobs++;
      stats.failedReasons.push(err.message || 'unknown error');
    }
  }

  await ImportLog.create({
    sourceUrl,
    fileName,
    ...stats,
    batchSize: jobs.length
  });

  return stats;
}, { connection: redisConnection,
   concurrency: parseInt(process.env.WORKER_CONCURRENCY || '5'),
  lockDuration: 600000, // 10 minutes
    stalledInterval: 300000, // 5 minutes between stall checks
     });

worker.on('failed', (job, err) => {
  console.error('Job failed', job.id, err);
});

console.log("Worker is running and waiting for jobs...");
