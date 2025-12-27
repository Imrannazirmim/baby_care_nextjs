import { migrateUserBookings } from "@/lib/bookingMigration";
import { NextResponse } from "next/server";

/**
 * Migration endpoint to fix bookings with old Google OAuth IDs
 *
 * Request body: {
 *   googleAuthId: "118340363394553209673",
 *   mongoDBUserId: "694f81d873772893d83f3dee"
 * }
 */
export async function POST(request) {
    try {
        const { googleAuthId, mongoDBUserId } = await request.json();

        if (!googleAuthId || !mongoDBUserId) {
            return NextResponse.json({ error: "googleAuthId and mongoDBUserId are required" }, { status: 400 });
        }

        const result = await migrateUserBookings(googleAuthId, mongoDBUserId);

        return NextResponse.json(
            {
                message: "Migration completed",
                ...result,
            },
            { status: 200 }
        );
    } catch (error) {
        return NextResponse.json({ error: error.message || "Migration failed" }, { status: 500 });
    }
}
