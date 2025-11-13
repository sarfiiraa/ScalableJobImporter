import mongoose from 'mongoose';

const ImportLogSchema = new mongoose.Schema({
  sourceUrl: String,
  fileName: String,
  timestamp: { type: Date, default: Date.now },
  totalFetched: Number,
  totalImported: Number,
  newJobs: Number,
  updatedJobs: Number,
  failedJobs: Number,
  failedReasons: [String],
  batchSize: Number
});

export default mongoose.model('ImportLog', ImportLogSchema);
