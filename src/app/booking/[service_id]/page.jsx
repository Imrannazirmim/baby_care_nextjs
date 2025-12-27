"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import { DISTRICTS, DIVISIONS, DURATION_TYPES } from "@/utils/constansts";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { use, useEffect, useState } from "react";
// import { DIVISIONS, DISTRICTS, DURATION_TYPES } from '@/utils/constants';
// import ProtectedRoute from '@/components/ProtectedRoute';

function BookingPageContent({ params }) {
    const router = useRouter();
    const { data: session } = useSession();
    const [service, setService] = useState(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [currentStep, setCurrentStep] = useState(1);
    const [error, setError] = useState(null);

    const [formData, setFormData] = useState({
        duration: 4,
        durationType: DURATION_TYPES.HOURLY,
        startDate: "",
        startTime: "",
        division: "Dhaka",
        district: "Dhaka",
        city: "Gulshan",
        area: "Gulshan 1",
        address: "",
        specialInstructions: "",
    });

    const [districts, setDistricts] = useState([]);
    const [totalCost, setTotalCost] = useState(0);
    const [serviceFee, setServiceFee] = useState(5.0);

    useEffect(() => {
        fetchService();
        // Set default date to today
        const today = new Date().toISOString().split("T")[0];
        setFormData((prev) => ({ ...prev, startDate: today }));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [params.service_id]);

    useEffect(() => {
        if (formData.division) {
            setDistricts(DISTRICTS[formData.division] || []);
        }
    }, [formData.division]);

    useEffect(() => {
        if (service) {
            const pricePerUnit =
                formData.durationType === DURATION_TYPES.HOURLY ? service.pricePerHour : service.pricePerDay;
            setTotalCost(formData.duration * pricePerUnit + serviceFee);
        }
    }, [formData.duration, formData.durationType, service, serviceFee]);

    const fetchService = async () => {
        try {
            setError(null);
            const res = await fetch(`/api/services/${params.service_id}`);
            if (!res.ok) throw new Error("Service not found");
            const data = await res.json();
            setService(data);
        } catch (err) {
            setError("Failed to load service. Redirecting...");
            setTimeout(() => router.push("/"), 2000);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.startDate || !formData.startTime) {
            setError("Please select start date and time");
            return;
        }

        setSubmitting(true);

        try {
            setError(null);
            const res = await fetch("/api/bookings", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    serviceId: params.service_id,
                    ...formData,
                    serviceFee,
                    totalCost,
                }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || "Failed to create booking");
            }

            // Redirect to confirmation page
            router.push(`/booking/confirmation/${data.bookingId}`);
        } catch (err) {
            setError(err.message || "An error occurred");
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    if (error && !service) {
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

    const serviceRate = formData.durationType === DURATION_TYPES.HOURLY ? service.pricePerHour : service.pricePerDay;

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

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Left Side - Form */}
                        <div className="lg:col-span-2">
                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Step 1: Schedule Duration */}
                                <div className="bg-white rounded-2xl shadow-sm p-6">
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold">
                                            1
                                        </div>
                                        <h2 className="text-xl font-bold">Schedule Duration</h2>
                                    </div>

                                    {/* Rate Type */}
                                    <div className="mb-6">
                                        <label className="block text-sm font-medium text-gray-700 mb-3">
                                            Rate Type
                                        </label>
                                        <div className="grid grid-cols-2 gap-4">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setFormData({ ...formData, durationType: DURATION_TYPES.HOURLY })
                                                }
                                                className={`p-4 rounded-xl border-2 transition flex items-center justify-center gap-2 ${
                                                    formData.durationType === DURATION_TYPES.HOURLY
                                                        ? "border-blue-600 bg-blue-50"
                                                        : "border-gray-200 hover:border-gray-300"
                                                }`}
                                            >
                                                <span className="text-lg">⏰</span>
                                                <span className="font-medium">Hourly Rate</span>
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setFormData({ ...formData, durationType: DURATION_TYPES.DAILY })
                                                }
                                                className={`p-4 rounded-xl border-2 transition flex items-center justify-center gap-2 ${
                                                    formData.durationType === DURATION_TYPES.DAILY
                                                        ? "border-blue-600 bg-blue-50"
                                                        : "border-gray-200 hover:border-gray-300"
                                                }`}
                                            >
                                                <span className="text-lg">📅</span>
                                                <span className="font-medium">Daily Rate</span>
                                            </button>
                                        </div>
                                    </div>

                                    {/* Start Date & Time */}
                                    <div className="grid grid-cols-2 gap-4 mb-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Start Date & Time
                                            </label>
                                            <div className="relative">
                                                <input
                                                    type="date"
                                                    required
                                                    value={formData.startDate}
                                                    onChange={(e) =>
                                                        setFormData({ ...formData, startDate: e.target.value })
                                                    }
                                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Duration (Hours)
                                            </label>
                                            <div className="flex items-center border border-gray-300 rounded-xl overflow-hidden">
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        formData.duration > 1 &&
                                                        setFormData({ ...formData, duration: formData.duration - 1 })
                                                    }
                                                    className="px-4 py-3 bg-gray-100 hover:bg-gray-200 transition"
                                                >
                                                    −
                                                </button>
                                                <input
                                                    type="number"
                                                    min="1"
                                                    required
                                                    value={formData.duration}
                                                    onChange={(e) =>
                                                        setFormData({
                                                            ...formData,
                                                            duration: parseInt(e.target.value) || 1,
                                                        })
                                                    }
                                                    className="flex-1 text-center px-4 py-3 border-none focus:ring-0"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setFormData({ ...formData, duration: formData.duration + 1 })
                                                    }
                                                    className="px-4 py-3 bg-gray-100 hover:bg-gray-200 transition"
                                                >
                                                    +
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Start Time */}
                                    <div>
                                        <input
                                            type="time"
                                            required
                                            value={formData.startTime}
                                            onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            placeholder="--:--"
                                        />
                                    </div>
                                </div>

                                {/* Step 2: Location Details */}
                                <div className="bg-white rounded-2xl shadow-sm p-6">
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold">
                                            2
                                        </div>
                                        <h2 className="text-xl font-bold">Location Details</h2>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4 mb-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Division
                                            </label>
                                            <select
                                                required
                                                value={formData.division}
                                                onChange={(e) =>
                                                    setFormData({ ...formData, division: e.target.value, district: "" })
                                                }
                                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
                                            >
                                                {DIVISIONS.map((div) => (
                                                    <option key={div} value={div}>
                                                        {div}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                District
                                            </label>
                                            <select
                                                required
                                                value={formData.district}
                                                onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
                                            >
                                                {districts.map((dist) => (
                                                    <option key={dist} value={dist}>
                                                        {dist}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4 mb-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                City/Thana
                                            </label>
                                            <input
                                                type="text"
                                                required
                                                value={formData.city}
                                                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                placeholder="e.g., Gulshan"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Area</label>
                                            <input
                                                type="text"
                                                required
                                                value={formData.area}
                                                onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                placeholder="e.g., Gulshan 1"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Detailed Address
                                        </label>
                                        <textarea
                                            required
                                            value={formData.address}
                                            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                            rows="3"
                                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                                            placeholder="House No, Road No, Flat No, Landmark..."
                                        />
                                    </div>
                                </div>

                                {/* Step 3: Special Instructions */}
                                <div className="bg-white rounded-2xl shadow-sm p-6">
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-semibold">
                                            📝
                                        </div>
                                        <h2 className="text-xl font-bold">Special Instructions</h2>
                                    </div>

                                    <textarea
                                        value={formData.specialInstructions}
                                        onChange={(e) =>
                                            setFormData({ ...formData, specialInstructions: e.target.value })
                                        }
                                        rows="4"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                                        placeholder="Any specific needs for the caretaker? (e.g., Allergies, medication schedule)"
                                    />
                                </div>
                            </form>
                        </div>

                        {/* Right Side - Booking Summary */}
                        <div className="lg:col-span-1">
                            <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-24">
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="text-lg font-bold">Booking Summary</h3>
                                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                                        PENDING
                                    </span>
                                </div>

                                {/* Caretaker Info */}
                                <div className="flex items-center gap-3 mb-6 pb-6 border-b">
                                    <div className="w-12 h-12 bg-linear-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white text-xl">
                                        👤
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Caretaker</p>
                                        <p className="font-semibold">{service.name}</p>
                                        <div className="flex items-center gap-1 text-yellow-500 text-sm">
                                            ⭐ <span className="text-gray-600">4.9 (120 reviews)</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Summary Details */}
                                <div className="space-y-4 mb-6">
                                    <div className="flex items-start gap-3">
                                        <span className="text-gray-400">💰</span>
                                        <div className="flex-1">
                                            <p className="text-sm text-gray-500">Service Rate</p>
                                            <p className="font-semibold">
                                                ৳{serviceRate} /{" "}
                                                {formData.durationType === DURATION_TYPES.HOURLY ? "hr" : "day"}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <span className="text-gray-400">⏱️</span>
                                        <div className="flex-1">
                                            <p className="text-sm text-gray-500">Duration</p>
                                            <p className="font-semibold">
                                                {formData.duration}{" "}
                                                {formData.durationType === DURATION_TYPES.HOURLY ? "Hours" : "Days"}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <span className="text-gray-400">💵</span>
                                        <div className="flex-1">
                                            <p className="text-sm text-gray-500">Service Fee</p>
                                            <p className="font-semibold">৳{serviceFee.toFixed(2)}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Total Cost */}
                                <div className="bg-blue-50 rounded-xl p-4 mb-6">
                                    <div className="flex justify-between items-center">
                                        <span className="text-gray-700 font-medium">Total Cost</span>
                                        <span className="text-2xl font-bold text-blue-600">
                                            ৳{totalCost.toFixed(2)}
                                        </span>
                                    </div>
                                </div>

                                {/* Map Preview */}
                                <div className="mb-6 rounded-xl overflow-hidden">
                                    <div className="bg-linear-to-br from-green-100 to-blue-100 h-32 flex items-center justify-center text-gray-500">
                                        📍 {formData.area || "Location"}, {formData.city || "City"}
                                    </div>
                                </div>

                                {/* Confirm Button */}
                                <button
                                    onClick={handleSubmit}
                                    disabled={submitting}
                                    className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold hover:bg-blue-700 transition disabled:opacity-50 flex items-center justify-center gap-2"
                                >
                                    {submitting ? (
                                        <>
                                            <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                                            Processing...
                                        </>
                                    ) : (
                                        <>Confirm Booking →</>
                                    )}
                                </button>

                                <p className="text-xs text-gray-500 text-center mt-3 flex items-center justify-center gap-1">
                                    🔒 Secure booking. Payment collected after approval
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function BookingPage({ params }) {
    const resolvedParams = use(params);
    return (
        <ProtectedRoute>
            <BookingPageContent params={resolvedParams} />
        </ProtectedRoute>
    );
}
