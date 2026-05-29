import { MongoClient } from "mongodb";
import { flights } from "../data/flights.js";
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

async function seedFlights() {
    const client = new MongoClient(uri);

    try {
        await client.connect();

        const db = client.db(dbName);
        const flightsCollection = db.collection("flights");

        await flightsCollection.deleteMany({});
        await flightsCollection.insertMany(flights);

        console.log(`${flights.length} flights inserted into MongoDB.`);
    } catch (error) {
        console.error("Failed to seed flights:", error);
    } finally {
        await client.close();
    }
}

seedFlights();