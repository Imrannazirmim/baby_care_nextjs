import { authOptions } from "@/lib/auth";
import { getBookingById, updateBookingStatus } from "@/models/Booking";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

export async function GET(request, { params }) {
    try {
        const session = await getServerSession(authOptions);

        if (!session) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { id } = await params;
        const booking = await getBookingById(id);

        if (!booking) {
            return NextResponse.json({ error: "Booking not found" }, { status: 404 });
        }

        // Check if booking belongs to user
        const userIdStr = session.user?.id || "";
        const bookingUserIdStr = booking.userId?.toString() || "";

        if (bookingUserIdStr !== userIdStr) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
        }

        return NextResponse.json(booking);
    } catch (error) {
        return NextResponse.json({ error: error.message || "Failed to fetch booking" }, { status: 500 });
    }
}

export async function PATCH(request, { params }) {
    try {
        const session = await getServerSession(authOptions);

        if (!session) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const body = await request.json();
        const { status } = body;

        if (!status) {
            return NextResponse.json({ error: "Status is required" }, { status: 400 });
        }

        const { id } = await params;
        const booking = await getBookingById(id);

        if (!booking) {
            return NextResponse.json({ error: "Booking not found" }, { status: 404 });
        }

        // Check if booking belongs to user
        const userIdStr = session.user?.id || "";
        const bookingUserIdStr = booking.userId?.toString() || "";

        if (bookingUserIdStr !== userIdStr) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
        }

        await updateBookingStatus(id, status);

        return NextResponse.json({ message: "Booking updated successfully" });
    } catch (error) {
        return NextResponse.json({ error: error.message || "Failed to update booking" }, { status: 500 });
    }
}
