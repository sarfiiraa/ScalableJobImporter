import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();
import { connectDB } from './config/db.js';
import importRoutes from './routes/importRoutes.js';
import { fetchAndEnqueue } from './services/fetchService.js';
import cron from 'node-cron';

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/imports', importRoutes);

// connect DB
await connectDB(process.env.MONGO_URI);

// schedule: run on every hour at minute 0
cron.schedule('0 * * * *', async () => {
  console.log('Running scheduled feed fetch');

  const feeds = [
  "https://jobicy.com/?feed=job_feed",
  "https://jobicy.com/?feed=job_feed&job_categories=smm&job_types=full-time",
  "https://jobicy.com/?feed=job_feed&job_categories=seller&job_types=full-time&search_region=france",
  "https://jobicy.com/?feed=job_feed&job_categories=design-multimedia",
  "https://jobicy.com/?feed=job_feed&job_categories=data-science",
  "https://jobicy.com/?feed=job_feed&job_categories=copywriting",
  "https://jobicy.com/?feed=job_feed&job_categories=business",
  "https://jobicy.com/?feed=job_feed&job_categories=management",
  "https://www.higheredjobs.com/rss/articleFeed.cfm"
];
  for (const url of feeds) {
    try {
      const total = await fetchAndEnqueue(url, parseInt(process.env.BATCH_SIZE || '50'));
      console.log(`Enqueued ${total} items from ${url}`);
    } catch (err) {
      console.error('Failed to fetch ' + url, err.message);
    }
  }
});

export default app;
