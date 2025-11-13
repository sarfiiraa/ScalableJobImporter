# Scalable Job Importer

A scalable background job importer system built with **Node.js**, **Express**, **BullMQ**, **Redis**, and **MongoDB**, with a **Tailwind + React** frontend for viewing import logs.

This project demonstrates how to handle large-scale data imports efficiently, queue jobs for background processing, and monitor import history in real-time.

---

## Features

- **Background Job Queue** using BullMQ and Redis
- **Worker Process** for executing imports asynchronously
- **Cron Scheduler** for automatic imports at specific times
- **MongoDB** for storing job logs
- **REST API** for viewing import history (with pagination)
- **React + Tailwind** dashboard for monitoring imports
- **Cloud-ready setup** (Vercel for frontend, Render/AWS for backend)

---

### Installation Process

### 1 Clone the repo

git clone https://github.com/sarfiiraa/ScalableJobImporter.git
cd ScalableJobImporter


###  2 Setup Environment variable

    In /server/.env

    .env file Pattern is present in .env.example file inside server directory

    example
        PORT=5000
        MONGO_URI=your_mongodb_connection_string
        REDIS_URL=redis://default:<password>@<host>:<port>


###  3. Install Dependencies

    cd server
    npm install

    cd client
    npm install

###  4. Run the backend locally

    Terminal 1: Start the Express server

        cd server
        npm start

    Terminal 2: Start the job worker

        cd server/workers
        node jobWorker.js

    This worker listens for new import jobs and processes them in the background.

### 5. Run the frontend

    cd client
    npm run dev

    The app should open at http://localhost:5173

