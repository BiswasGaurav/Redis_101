import express from "express";
import Redis from "ioredis";
import mongoose from "mongoose";

const app = express();

const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379");
redis.on("error", (err) => {
    console.error("Redis error:", err.message);
});

app.get('/redis', async (req, res) => {
    try {
        const reply = await redis.ping();
        res.json({redis: reply});
    } catch (err) {
        res.status(500).json({error: err.message});
    }
})

app.get('/mongo', async (req, res) => {
    try {
        const url = process.env.MONGO_URL || "mongodb://localhost:27017/chai_aur_redis"
        if(mongoose.connection.readyState === 0) {
            await mongoose.connect(url)
        }
        res.json(
            {
                mongo: "Connected",
                database: mongoose.connection.name
            }
        )
    } catch (err) {
        res.status(500).json({error: err.message});
    }
})

app.listen(3000, () => {
    console.log("Server is running on port 3000");
})
