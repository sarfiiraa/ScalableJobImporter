import axios from 'axios';
import { xmlToJson } from '../utils/xmlToJson.js';
import { jobQueue } from '../queues/jobQueue.js';

export const fetchAndEnqueue = async (url, batchSize = 50) => {
  const res = await axios.get(url, { timeout: 20000 });
  const json = await xmlToJson(res.data);

  // typical rss path: rss.channel.item => array or single object
  const items = (json?.rss?.channel?.item) || (json?.feed?.entry) || [];
  const jobs = Array.isArray(items) ? items : [items];

 
  // chunk and add to queue
  for (let i=0; i<jobs.length; i += batchSize) {
    const chunk = jobs.slice(i, i+batchSize);
    await jobQueue.add('import-batch', { sourceUrl: url, jobs: chunk, fileName: url }, { attempts: 3, backoff: { type: 'exponential', delay: 1000 } });
  }
  return jobs.length;
};
