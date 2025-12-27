import { authOptions } from "@/lib/auth";
import { createBooking, getUserBookings } from "@/models/Booking";
import { getServiceById } from "@/models/Service";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

export async function POST(request) {
    try {
        const session = await getServerSession(authOptions);

        if (!session) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const body = await request.json();
        const {
            serviceId,
            duration,
            durationType,
            startDate,
            startTime,
            division,
            district,
            city,
            area,
            address,
            specialInstructions,
            serviceFee,
            totalCost,
        } = body;

        // Get service details
        const service = await getServiceById(serviceId);
        if (!service) {
            return NextResponse.json({ error: "Service not found" }, { status: 404 });
        }

        // Calculate total cost if not provided
        const pricePerUnit = durationType === "hourly" ? service.pricePerHour : service.pricePerDay;
        const calculatedTotal = totalCost || duration * pricePerUnit + (serviceFee || 5);

        // Create booking
        const bookingData = {
            userId: session.user.id,
            serviceId,
            serviceName: service.name,
            duration,
            durationType,
            startDate,
            startTime,
            location: {
                division,
                district,
                city,
                area,
                address,
            },
            specialInstructions: specialInstructions || "",
            serviceFee: serviceFee || 5.0,
            totalCost: calculatedTotal,
            status: "Pending",
        };

        const result = await createBooking(bookingData);
        const bookingId = result.insertedId.toString();

        return NextResponse.json(
            {
                message: "Booking created successfully",
                bookingId,
            },
            { status: 201 }
        );
    } catch (error) {
        return NextResponse.json({ error: error.message || "Failed to create booking" }, { status: 500 });
    }
}

export async function GET(request) {
    try {
        const session = await getServerSession(authOptions);

        if (!session) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        if (!session.user?.id) {
            return NextResponse.json({ error: "User ID not found in session" }, { status: 400 });
        }

        const bookings = await getUserBookings(session.user.id);
        return NextResponse.json(bookings);
    } catch (error) {
        return NextResponse.json({ error: error.message || "Failed to fetch bookings" }, { status: 500 });
    }
}
