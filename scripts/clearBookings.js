import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB;

if (!uri) {
    throw new Error("MONGODB_URI is missing from .env.local");
}

if (!dbName) {
    throw new Error("MONGODB_DB is missing from .env.local");
}

async function clearBookings() {
    const client = new MongoClient(uri);

    try {
        await client.connect();

        const db = client.db(dbName);
        const result = await db.collection("bookings").deleteMany({});

        console.log(`${result.deletedCount} booking(s) deleted from MongoDB.`);
    } catch (error) {
        console.error("Failed to clear bookings:", error);
    } finally {
        await client.close();
    }
}

clearBookings();