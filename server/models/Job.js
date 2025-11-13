import mongoose from 'mongoose';

const JobSchema = new mongoose.Schema({
    jobId: { type: String, required: true, unique: true },
    title: String,
    company: String,
    location: String,
    jobType: String,
    link: String,
    description: String,
    content: String,
    imageUrl: String,
    pubDate: Date,
}, { timestamps: true });

export default mongoose.model('Job', JobSchema);
