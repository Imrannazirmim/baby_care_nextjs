/**
 * Migration Script
 * Run this script to migrate bookings from Google OAuth IDs to MongoDB user IDs
 *
 * Usage: node scripts/migrate-bookings.js
 */

const { MongoClient, ObjectId } = require("mongodb");

const MONGODB_URI = process.env.MONGODB_URI;
const GOOGLE_AUTH_ID = "118340363394553209673";
const MONGODB_USER_ID = "694f81d873772893d83f3dee";

async function migrate() {
    let client;

    try {
        if (!MONGODB_URI) {
            throw new Error("MONGODB_URI environment variable is not set");
        }

        client = new MongoClient(MONGODB_URI);
        await client.connect();

        const db = client.db();
        const bookingsCollection = db.collection("bookings");

        // Find all bookings with the old Google Auth ID
        const oldBookings = await bookingsCollection.find({ userId: GOOGLE_AUTH_ID }).toArray();

        if (oldBookings.length === 0) {
            return;
        }

        // Update bookings
        const result = await bookingsCollection.updateMany(
            { userId: GOOGLE_AUTH_ID },
            { $set: { userId: MONGODB_USER_ID, updatedAt: new Date() } }
        );

        // Verify migration
        const migratedBookings = await bookingsCollection.find({ userId: MONGODB_USER_ID }).toArray();
    } catch (error) {
        process.exit(1);
    } finally {
        if (client) {
            await client.close();
        }
    }
}

migrate();
