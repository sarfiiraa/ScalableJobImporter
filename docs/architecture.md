# System Architecture — Scalable Job Importer

---

##  Overview

The Scalable Job Importer is designed to handle large-scale data imports efficiently using a **distributed queue-based architecture**.  
It separates API requests, background processing, and UI monitoring for scalability and fault tolerance.

---

##  Core Components

### 1️⃣ Express Backend
Handles API requests and controls the system workflow:

- `/api/imports/history` — fetches import logs from MongoDB
- Schedules cron jobs to run imports automatically

### 2️⃣ BullMQ + Redis Queue
- BullMQ provides robust **job management and retry logic**.
- Redis acts as the **in-memory broker** where jobs are queued.
- This ensures import tasks don’t block the main Express thread.

Example flow:

**User/API → Queue (BullMQ) → Worker → MongoDB**


---

### 3️⃣ Worker Process
- Listens for new jobs in the queue.
- Fetches data from a source (e.g., external API or file).
- Imports and processes it in batches.
- Saves results and stats in `ImportLog` collection.

This allows heavy tasks to run **independently** from the API server.

---

### 4️⃣ MongoDB
Stores all import logs:
```js
{
  fileName: String,
  sourceUrl: String,
  totalFetched: Number,
  totalImported: Number,
  failedJobs: Number,
  failedReasons: [String],
  timestamp: Date,
  batchSize: Number
}



┌──────────────┐      ┌──────────────┐      ┌───────────────┐      ┌───────────────┐
│   Frontend   │ ───▶ │   Express    │ ───▶ │   BullMQ Job  │ ───▶ │   Worker      │
│  (React)     │      │   API Server │      │   Queue (Redis)│      │ (Processes)  │
└──────────────┘      └──────────────┘      └───────────────┘      └───────────────┘
        ▲                                                              │
        │                                                              ▼
        └──────────────────────────── MongoDB (Import Logs) ◀──────────┘


### How It Works

1 Cron or manual trigger adds a job to Redis queue.

2 Worker picks it up, processes the import (e.g., fetch jobs, parse data, store results).

3 Logs are stored in MongoDB.

4 Frontend fetches history via /api/imports/history.

5 Users can monitor job stats like total fetched, imported, and failed.


