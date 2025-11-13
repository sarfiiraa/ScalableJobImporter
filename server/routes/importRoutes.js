import express from 'express';
import ImportLog from '../models/ImportLog.js';
const router = express.Router();

router.get('/history', async (req, res) => {
  const { page = 1, limit = 50 } = req.query;
  const logs = await ImportLog.find().sort({ timestamp: -1 }).skip((page-1)*limit).limit(parseInt(limit));
  const total = await ImportLog.countDocuments();
  res.json({ data: logs, total });
});

// endpoint to trigger manual fetch (useful for testing)
router.post('/fetch', async (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: 'url required' });
  const { fetchAndEnqueue } = await import('../services/fetchService.js');
  try {
    const total = await fetchAndEnqueue(url, parseInt(process.env.BATCH_SIZE || '50'));
    return res.json({ enqueued: total });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

export default router;
