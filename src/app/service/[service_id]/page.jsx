import { getServiceById } from "@/models/Service";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }) {
    const { service_id } = await params;
    const service = await getServiceById(service_id);

    if (!service) {
        return {
            title: "Service Not Found",
        };
    }

    return {
        title: `${service.name} - Care.xyz`,
        description: service.fullDescription,
        openGraph: {
            title: service.name,
            description: service.fullDescription,
            type: "website",
        },
    };
}

export default async function ServiceDetailPage({ params }) {
    const { service_id } = await params;
    const service = await getServiceById(service_id);

    if (!service) {
        notFound();
    }

    const serializedService = JSON.parse(JSON.stringify(service));

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="max-w-4xl mx-auto">
                {/* Service Header */}
                <div className="bg-linear-to-r from-blue-600 to-blue-800 text-white rounded-lg p-8 mb-8">
                    <div className="flex items-center gap-4 mb-4">
                        <span className="text-6xl">{getServiceIcon(serializedService.slug)}</span>
                        <div>
                            <h1 className="text-4xl font-bold">{serializedService.name}</h1>
                            <p className="text-blue-100 text-lg">{serializedService.description}</p>
                        </div>
                    </div>
                </div>

                {/* Pricing */}
                <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
                    <h2 className="text-2xl font-bold mb-4">Pricing</h2>
                    <div className="grid grid-cols-2 gap-6">
                        <div className="border-2 border-blue-200 rounded-lg p-6 text-center">
                            <p className="text-gray-600 mb-2">Hourly Rate</p>
                            <p className="text-4xl font-bold text-blue-600">৳{serializedService.pricePerHour}</p>
                            <p className="text-sm text-gray-500 mt-2">per hour</p>
                        </div>
                        <div className="border-2 border-blue-600 rounded-lg p-6 text-center bg-blue-50">
                            <p className="text-gray-600 mb-2">Daily Rate</p>
                            <p className="text-4xl font-bold text-blue-600">৳{serializedService.pricePerDay}</p>
                            <p className="text-sm text-gray-500 mt-2">per day (24 hours)</p>
                        </div>
                    </div>
                </div>

                {/* About Service */}
                <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
                    <h2 className="text-2xl font-bold mb-4">About This Service</h2>
                    <p className="text-gray-700 text-lg">{serializedService.fullDescription}</p>
                </div>

                {/* Features */}
                <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
                    <h2 className="text-2xl font-bold mb-4">What&apos;s Included</h2>
                    <ul className="space-y-3">
                        {serializedService.features.map((feature, index) => (
                            <li key={index} className="flex items-start gap-3">
                                <span className="text-green-500 text-xl">✓</span>
                                <span className="text-gray-700">{feature}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Book Button */}
                <div className="text-center">
                    <Link
                        href={`/booking/${serializedService._id}`}
                        className="inline-block bg-blue-600 text-white px-12 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition"
                    >
                        Book This Service Now
                    </Link>
                </div>
            </div>
        </div>
    );
}

function getServiceIcon(slug) {
    const icons = {
        "baby-care": "👶",
        "elderly-care": "👴",
        "sick-care": "🏥",
    };
    return icons[slug] || "🏥";
}
