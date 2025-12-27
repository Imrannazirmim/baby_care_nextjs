import clientPromise from "@/lib/mongodb";
import { ObjectId } from "mongodb";

export async function createBooking(bookingData) {
    const client = await clientPromise;
    const db = client.db();

    const result = await db.collection("bookings").insertOne({
        ...bookingData,
        status: "Pending",
        createdAt: new Date(),
        updatedAt: new Date(),
    });

    return result;
}

export async function getUserBookings(userId) {
    const client = await clientPromise;
    const db = client.db();

    // Validate userId
    if (!userId) {
        throw new Error("User ID is required");
    }

    let query;

    // Try to query with both string (legacy) and ObjectId formats
    try {
        const userObjectId = typeof userId === "string" ? new ObjectId(userId) : userId;
        // Query with both formats - handles both migrated and new bookings
        query = {
            $or: [
                { userId: userObjectId }, // ObjectId format (new bookings)
                { userId: userId }, // String format (legacy bookings that might not have been migrated)
            ],
        };
    } catch (err) {
        // If it's not a valid ObjectId, just query by string
        query = { userId: userId };
    }

    return await db.collection("bookings").find(query).sort({ createdAt: -1 }).toArray();
}

export async function getBookingById(id) {
    const client = await clientPromise;
    const db = client.db();
    return await db.collection("bookings").findOne({ _id: new ObjectId(id) });
}

export async function updateBookingStatus(id, status) {
    const client = await clientPromise;
    const db = client.db();

    return await db
        .collection("bookings")
        .updateOne({ _id: new ObjectId(id) }, { $set: { status, updatedAt: new Date() } });
}

export async function getAllBookings() {
    const client = await clientPromise;
    const db = client.db();

    return await db.collection("bookings").find({}).sort({ createdAt: -1 }).toArray();
}
