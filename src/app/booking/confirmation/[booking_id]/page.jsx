"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { use, useEffect, useState } from "react";

function BookingConfirmationContent({ params }) {
    const router = useRouter();
    const [booking, setBooking] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchBooking();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [params.booking_id]);

    const fetchBooking = async () => {
        try {
            setError(null);
            const res = await fetch(`/api/bookings/${params.booking_id}`);
            if (!res.ok) throw new Error("Booking not found");
            const data = await res.json();
            setBooking(data);
        } catch (error) {
            setError("Failed to load booking. Redirecting...");
            setTimeout(() => router.push("/my-bookings"), 2000);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-red-50 py-12">
                <div className="container mx-auto px-4">
                    <div className="max-w-md mx-auto bg-white rounded-xl shadow-lg p-6">
                        <p className="text-red-600 font-semibold text-center">{error}</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-linear-to-br from-blue-50 to-green-50 py-12">
            <div className="container mx-auto px-4">
                <div className="max-w-3xl mx-auto">
                    {/* Success Animation */}
                    <div className="text-center mb-8">
                        <div className="inline-block animate-bounce mb-4">
                            <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center">
                                <svg
                                    className="w-12 h-12 text-white"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={3}
                                        d="M5 13l4 4L19 7"
                                    />
                                </svg>
                            </div>
                        </div>
                        <h1 className="text-4xl font-bold text-gray-900 mb-2">Booking Confirmed!</h1>
                        <p className="text-lg text-gray-600">Your booking has been successfully created</p>
                    </div>

                    {/* Booking Details Card */}
                    <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
                        <div className="flex items-center justify-between mb-6 pb-6 border-b">
                            <div>
                                <p className="text-sm text-gray-500 mb-1">Booking ID</p>
                                <p className="text-xl font-bold text-gray-900">{booking._id}</p>
                            </div>
                            <div className="px-4 py-2 bg-green-100 text-green-700 rounded-full font-semibold">
                                {booking.status}
                            </div>
                        </div>

                        {/* Service Info */}
                        <div className="mb-6">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-16 h-16 bg-linear-to-br from-blue-400 to-blue-600 rounded-2xl flex items-center justify-center text-3xl">
                                    {getServiceIcon(booking.serviceName)}
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold text-gray-900">{booking.serviceName}</h2>
                                    <p className="text-gray-600">Professional Care Service</p>
                                </div>
                            </div>
                        </div>

                        {/* Details Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                            <div className="flex items-start gap-3">
                                <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center shrink-0">
                                    <span className="text-xl">📅</span>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 mb-1">Date & Time</p>
                                    <p className="font-semibold text-gray-900">
                                        {booking.startDate &&
                                            new Date(booking.startDate).toLocaleDateString("en-US", {
                                                weekday: "long",
                                                year: "numeric",
                                                month: "long",
                                                day: "numeric",
                                            })}
                                    </p>
                                    <p className="text-sm text-gray-600">
                                        {booking.startTime || "Time to be confirmed"}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center shrink-0">
                                    <span className="text-xl">⏱️</span>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 mb-1">Duration</p>
                                    <p className="font-semibold text-gray-900">
                                        {booking.duration} {booking.durationType === "hourly" ? "Hours" : "Days"}
                                    </p>
                                    <p className="text-sm text-gray-600">
                                        {booking.durationType === "hourly" ? "Hourly Rate" : "Daily Rate"}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center shrink-0">
                                    <span className="text-xl">📍</span>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 mb-1">Location</p>
                                    <p className="font-semibold text-gray-900">{booking.location.area}</p>
                                    <p className="text-sm text-gray-600">
                                        {booking.location.city}, {booking.location.district}
                                    </p>
                                    <p className="text-sm text-gray-500">{booking.location.division}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center shrink-0">
                                    <span className="text-xl">💰</span>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 mb-1">Total Cost</p>
                                    <p className="text-3xl font-bold text-blue-600">৳{booking.totalCost}</p>
                                    <p className="text-sm text-gray-600">Payment on confirmation</p>
                                </div>
                            </div>
                        </div>

                        {/* Address */}
                        <div className="bg-gray-50 rounded-xl p-4 mb-6">
                            <p className="text-sm text-gray-500 mb-1">Detailed Address</p>
                            <p className="text-gray-900">{booking.location.address}</p>
                        </div>

                        {/* Special Instructions */}
                        {booking.specialInstructions && (
                            <div className="bg-blue-50 rounded-xl p-4">
                                <p className="text-sm text-gray-500 mb-1">Special Instructions</p>
                                <p className="text-gray-900">{booking.specialInstructions}</p>
                            </div>
                        )}
                    </div>

                    {/* Info Box */}
                    <div className="bg-blue-600 text-white rounded-2xl p-6 mb-6">
                        <div className="flex items-start gap-4">
                            <div className="shrink-0">
                                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                                    <span className="text-2xl">📧</span>
                                </div>
                            </div>
                            <div>
                                <h3 className="font-bold text-lg mb-2">Check Your Email</h3>
                                <p className="text-blue-100">
                                    We&apos;ve sent a detailed booking invoice to your email address. Our team will
                                    contact you shortly to confirm the booking details.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* What's Next */}
                    <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
                        <h3 className="font-bold text-lg mb-4">What Happens Next?</h3>
                        <div className="space-y-4">
                            <div className="flex items-start gap-4">
                                <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold shrink-0">
                                    1
                                </div>
                                <div>
                                    <p className="font-semibold text-gray-900">Verification</p>
                                    <p className="text-sm text-gray-600">
                                        Our team will verify your booking details within 2 hours
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold shrink-0">
                                    2
                                </div>
                                <div>
                                    <p className="font-semibold text-gray-900">Caregiver Assignment</p>
                                    <p className="text-sm text-gray-600">
                                        We&apos;ll assign a qualified caregiver based on your requirements
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold shrink-0">
                                    3
                                </div>
                                <div>
                                    <p className="font-semibold text-gray-900">Confirmation Call</p>
                                    <p className="text-sm text-gray-600">
                                        You&apos;ll receive a call to confirm the final details
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center font-bold shrink-0">
                                    ✓
                                </div>
                                <div>
                                    <p className="font-semibold text-gray-900">Service Begins</p>
                                    <p className="text-sm text-gray-600">
                                        Your caregiver will arrive at the scheduled time
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link
                            href="/my-bookings"
                            className="flex-1 bg-blue-600 text-white py-4 rounded-xl font-semibold hover:bg-blue-700 transition text-center"
                        >
                            View My Bookings
                        </Link>
                        <Link
                            href="/"
                            className="flex-1 bg-white text-blue-600 border-2 border-blue-600 py-4 rounded-xl font-semibold hover:bg-blue-50 transition text-center"
                        >
                            Back to Home
                        </Link>
                    </div>

                    {/* Support */}
                    <div className="text-center mt-8">
                        <p className="text-gray-600 mb-2">Need help with your booking?</p>
                        <a href="tel:+8801XXXXXXXXX" className="text-blue-600 font-semibold hover:underline">
                            📞 Contact Support: +880 1XXX-XXXXXX
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}

function getServiceIcon(serviceName) {
    const icons = {
        "Baby Care": "👶",
        "Elderly Care": "👴",
        "Sick People Care": "🏥",
    };
    return icons[serviceName] || "🏥";
}

export default function BookingConfirmationPage({ params }) {
    const resolvedParams = use(params);
    return (
        <ProtectedRoute>
            <BookingConfirmationContent params={resolvedParams} />
        </ProtectedRoute>
    );
}
