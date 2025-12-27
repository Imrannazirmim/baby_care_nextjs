// src/app/my-bookings/page.js
"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import { BOOKING_STATUS } from "@/utils/constansts";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";
// import ProtectedRoute from '@/components/ProtectedRoute';
// import { BOOKING_STATUS } from '@/utils/constants';

function MyBookingsContent() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState("all");
    const [error, setError] = useState(null);
    const [successMessage, setSuccessMessage] = useState(null);
    const [cancellingId, setCancellingId] = useState(null);
    const router = useRouter();

    useEffect(() => {
        fetchBookings();
    }, []);

    useEffect(() => {
        // Auto-hide success message after 3 seconds
        if (successMessage) {
            const timer = setTimeout(() => setSuccessMessage(null), 3000);
            return () => clearTimeout(timer);
        }
    }, [successMessage]);

    useEffect(() => {
        // Auto-hide error message after 5 seconds
        if (error) {
            const timer = setTimeout(() => setError(null), 5000);
            return () => clearTimeout(timer);
        }
    }, [error]);

    const fetchBookings = async () => {
        try {
            setError(null);
            const res = await fetch("/api/bookings");
            if (!res.ok) throw new Error("Failed to fetch bookings");
            const data = await res.json();
            setBookings(data);
        } catch (err) {
            setError("Unable to load your bookings. Please try again later.");
        } finally {
            setLoading(false);
        }
    };

    const handleCancelBooking = async (bookingId) => {
        const result = await Swal.fire({
            title: "Cancel Booking?",
            text: "Are you sure you want to cancel this booking? This action cannot be undone.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#dc2626",
            cancelButtonColor: "#6b7280",
            confirmButtonText: "Yes, Cancel Booking",
            cancelButtonText: "No, Keep It",
        });

        if (!result.isConfirmed) return;

        setCancellingId(bookingId);
        try {
            const res = await fetch(`/api/bookings/${bookingId}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status: BOOKING_STATUS.CANCELLED }),
            });

            if (!res.ok) throw new Error("Failed to cancel booking");

            setSuccessMessage("Booking cancelled successfully");
            await Swal.fire({
                title: "Cancelled!",
                text: "Your booking has been cancelled.",
                icon: "success",
                timer: 2000,
                showConfirmButton: false,
            });
            fetchBookings();
        } catch (err) {
            setError(err.message || "Failed to cancel booking");
            await Swal.fire({
                title: "Error!",
                text: err.message || "Failed to cancel booking",
                icon: "error",
                confirmButtonColor: "#3b82f6",
            });
        } finally {
            setCancellingId(null);
        }
    };

    const filteredBookings = bookings.filter((booking) => {
        if (filter === "all") return true;
        return booking.status.toLowerCase() === filter;
    });

    const stats = {
        total: bookings.length,
        pending: bookings.filter((b) => b.status === BOOKING_STATUS.PENDING).length,
        confirmed: bookings.filter((b) => b.status === BOOKING_STATUS.CONFIRMED).length,
        completed: bookings.filter((b) => b.status === BOOKING_STATUS.COMPLETED).length,
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="container mx-auto px-4">
                <div className="max-w-7xl mx-auto">
                    {/* Error Notification */}
                    {error && (
                        <div className="mb-6 bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
                            <span className="text-xl">⚠️</span>
                            <div className="flex-1">
                                <p className="text-red-800 font-medium">Error</p>
                                <p className="text-red-700 text-sm">{error}</p>
                            </div>
                            <button onClick={() => setError(null)} className="text-red-400 hover:text-red-600 text-lg">
                                ✕
                            </button>
                        </div>
                    )}

                    {/* Success Notification */}
                    {successMessage && (
                        <div className="mb-6 bg-green-50 border border-green-200 rounded-xl p-4 flex items-start gap-3">
                            <span className="text-xl">✅</span>
                            <div className="flex-1">
                                <p className="text-green-800 font-medium">Success</p>
                                <p className="text-green-700 text-sm">{successMessage}</p>
                            </div>
                            <button
                                onClick={() => setSuccessMessage(null)}
                                className="text-green-400 hover:text-green-600 text-lg"
                            >
                                ✕
                            </button>
                        </div>
                    )}

                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Bookings</h1>
                        <p className="text-gray-600">Manage and track all your care service bookings</p>
                    </div>

                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                        <div className="bg-white rounded-2xl shadow-sm p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-500 mb-1">Total Bookings</p>
                                    <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
                                </div>
                                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                                    <span className="text-2xl">📋</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl shadow-sm p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-500 mb-1">Pending</p>
                                    <p className="text-3xl font-bold text-yellow-600">{stats.pending}</p>
                                </div>
                                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                                    <span className="text-2xl">⏳</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl shadow-sm p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-500 mb-1">Confirmed</p>
                                    <p className="text-3xl font-bold text-green-600">{stats.confirmed}</p>
                                </div>
                                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                                    <span className="text-2xl">✅</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl shadow-sm p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-500 mb-1">Completed</p>
                                    <p className="text-3xl font-bold text-blue-600">{stats.completed}</p>
                                </div>
                                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                                    <span className="text-2xl">🎉</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Filter Tabs */}
                    <div className="bg-white rounded-2xl shadow-sm p-2 mb-6">
                        <div className="flex flex-wrap gap-2">
                            <button
                                onClick={() => setFilter("all")}
                                className={`px-6 py-2 rounded-xl font-medium transition ${
                                    filter === "all" ? "bg-blue-600 text-white" : "text-gray-600 hover:bg-gray-100"
                                }`}
                            >
                                All Bookings
                            </button>
                            <button
                                onClick={() => setFilter("pending")}
                                className={`px-6 py-2 rounded-xl font-medium transition ${
                                    filter === "pending"
                                        ? "bg-yellow-600 text-white"
                                        : "text-gray-600 hover:bg-gray-100"
                                }`}
                            >
                                Pending
                            </button>
                            <button
                                onClick={() => setFilter("confirmed")}
                                className={`px-6 py-2 rounded-xl font-medium transition ${
                                    filter === "confirmed"
                                        ? "bg-green-600 text-white"
                                        : "text-gray-600 hover:bg-gray-100"
                                }`}
                            >
                                Confirmed
                            </button>
                            <button
                                onClick={() => setFilter("completed")}
                                className={`px-6 py-2 rounded-xl font-medium transition ${
                                    filter === "completed"
                                        ? "bg-blue-600 text-white"
                                        : "text-gray-600 hover:bg-gray-100"
                                }`}
                            >
                                Completed
                            </button>
                        </div>
                    </div>

                    {/* Bookings List */}
                    {filteredBookings.length === 0 ? (
                        <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
                            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-5xl">📋</span>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">
                                {filter === "all" ? "No bookings yet" : `No ${filter} bookings`}
                            </h3>
                            <p className="text-gray-600 mb-6">
                                {filter === "all"
                                    ? "You haven't made any bookings yet. Start by browsing our services."
                                    : `You don't have any ${filter} bookings at the moment.`}
                            </p>
                            <button
                                onClick={() => router.push("/")}
                                className="bg-blue-600 text-white px-8 py-3 rounded-xl hover:bg-blue-700 transition font-semibold"
                            >
                                Browse Services
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {filteredBookings.map((booking) => (
                                <div
                                    key={booking._id}
                                    className="bg-white rounded-2xl shadow-sm hover:shadow-md transition overflow-hidden"
                                >
                                    <div className="p-6">
                                        <div className="flex items-start justify-between mb-4">
                                            <div className="flex items-center gap-4">
                                                <div className="w-16 h-16 bg-linear-to-br from-blue-400 to-blue-600 rounded-2xl flex items-center justify-center text-3xl shrink-0">
                                                    {getServiceIcon(booking.serviceName)}
                                                </div>
                                                <div>
                                                    <h3 className="text-xl font-bold text-gray-900">
                                                        {booking.serviceName}
                                                    </h3>
                                                    <p className="text-sm text-gray-500">ID: {booking._id.slice(-8)}</p>
                                                    <p className="text-sm text-gray-600 mt-1">
                                                        Booked on{" "}
                                                        {new Date(booking.createdAt).toLocaleDateString("en-US", {
                                                            month: "short",
                                                            day: "numeric",
                                                            year: "numeric",
                                                        })}
                                                    </p>
                                                </div>
                                            </div>
                                            <span
                                                className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap ${getStatusColor(
                                                    booking.status
                                                )}`}
                                            >
                                                {booking.status}
                                            </span>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center shrink-0">
                                                    <span>📅</span>
                                                </div>
                                                <div>
                                                    <p className="text-xs text-gray-500">Date</p>
                                                    <p className="font-semibold text-sm">
                                                        {booking.startDate
                                                            ? new Date(booking.startDate).toLocaleDateString("en-US", {
                                                                  month: "short",
                                                                  day: "numeric",
                                                              })
                                                            : "TBD"}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center shrink-0">
                                                    <span>⏱️</span>
                                                </div>
                                                <div>
                                                    <p className="text-xs text-gray-500">Duration</p>
                                                    <p className="font-semibold text-sm">
                                                        {booking.duration}{" "}
                                                        {booking.durationType === "hourly" ? "hrs" : "days"}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center shrink-0">
                                                    <span>📍</span>
                                                </div>
                                                <div>
                                                    <p className="text-xs text-gray-500">Location</p>
                                                    <p className="font-semibold text-sm">{booking.location.area}</p>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center shrink-0">
                                                    <span>💰</span>
                                                </div>
                                                <div>
                                                    <p className="text-xs text-gray-500">Total Cost</p>
                                                    <p className="font-bold text-blue-600">৳{booking.totalCost}</p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Progress Bar for Pending/Confirmed */}
                                        {(booking.status === BOOKING_STATUS.PENDING ||
                                            booking.status === BOOKING_STATUS.CONFIRMED) && (
                                            <div className="mb-4">
                                                <div className="flex items-center justify-between text-sm mb-2">
                                                    <span className="text-gray-600">
                                                        {booking.status === BOOKING_STATUS.PENDING
                                                            ? "Awaiting Confirmation"
                                                            : "Confirmed - Service Scheduled"}
                                                    </span>
                                                    <span className="text-gray-500">
                                                        {booking.status === BOOKING_STATUS.PENDING ? "25%" : "75%"}
                                                    </span>
                                                </div>
                                                <div className="w-full bg-gray-200 rounded-full h-2">
                                                    <div
                                                        className={`h-2 rounded-full transition-all ${
                                                            booking.status === BOOKING_STATUS.PENDING
                                                                ? "bg-yellow-500 w-1/4"
                                                                : "bg-green-500 w-3/4"
                                                        }`}
                                                    />
                                                </div>
                                            </div>
                                        )}

                                        {/* Action Buttons */}
                                        <div className="flex flex-wrap gap-3 pt-4 border-t">
                                            <button
                                                onClick={() => router.push(`/booking/confirmation/${booking._id}`)}
                                                className="flex-1 min-w-37.5 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition font-medium"
                                            >
                                                View Details
                                            </button>

                                            {booking.status === BOOKING_STATUS.PENDING && (
                                                <button
                                                    onClick={() => handleCancelBooking(booking._id)}
                                                    disabled={cancellingId === booking._id}
                                                    className="flex-1 min-w-37.5 bg-white text-red-600 border-2 border-red-600 px-6 py-3 rounded-xl hover:bg-red-50 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                                                >
                                                    {cancellingId === booking._id ? "Cancelling..." : "Cancel Booking"}
                                                </button>
                                            )}

                                            {booking.status === BOOKING_STATUS.CONFIRMED && (
                                                <button className="flex-1 min-w-37.5 bg-green-50 text-green-700 border-2 border-green-200 px-6 py-3 rounded-xl hover:bg-green-100 transition font-medium">
                                                    Contact Support
                                                </button>
                                            )}

                                            {booking.status === BOOKING_STATUS.COMPLETED && (
                                                <button className="flex-1 min-w-37.5 bg-yellow-50 text-yellow-700 border-2 border-yellow-200 px-6 py-3 rounded-xl hover:bg-yellow-100 transition font-medium">
                                                    Rate Service ⭐
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Help Section */}
                    {bookings.length > 0 && (
                        <div className="bg-linear-to-r from-blue-600 to-blue-700 rounded-2xl p-8 mt-8 text-white">
                            <div className="flex items-center justify-between flex-wrap gap-4">
                                <div>
                                    <h3 className="text-xl font-bold mb-2">Need Help with Your Booking?</h3>
                                    <p className="text-blue-100">Our support team is available 24/7 to assist you</p>
                                </div>
                                <a
                                    href="tel:+8801XXXXXXXXX"
                                    className="bg-white text-blue-600 px-8 py-3 rounded-xl font-semibold hover:bg-blue-50 transition"
                                >
                                    Contact Support
                                </a>
                            </div>
                        </div>
                    )}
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

function getStatusColor(status) {
    const colors = {
        [BOOKING_STATUS.PENDING]: "bg-yellow-100 text-yellow-800 border border-yellow-200",
        [BOOKING_STATUS.CONFIRMED]: "bg-green-100 text-green-800 border border-green-200",
        [BOOKING_STATUS.COMPLETED]: "bg-blue-100 text-blue-800 border border-blue-200",
        [BOOKING_STATUS.CANCELLED]: "bg-red-100 text-red-800 border border-red-200",
    };
    return colors[status] || "bg-gray-100 text-gray-800 border border-gray-200";
}

export default function MyBookingsPage() {
    return (
        <ProtectedRoute>
            <MyBookingsContent />
        </ProtectedRoute>
    );
}
