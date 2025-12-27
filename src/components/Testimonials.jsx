export default function Testimonials() {
    const testimonials = [
        {
            name: "Fatema Rahman",
            location: "Dhaka",
            text: "Care.xyz এর সার্ভিস অসাধারণ! আমার মায়ের জন্য যে caregiver পাঠিয়েছিল, তিনি খুবই যত্নশীল এবং পেশাদার।",
            rating: 5,
        },
        {
            name: "Kamal Hossain",
            location: "Chittagong",
            text: "আমার বাচ্চার জন্য babysitter খুঁজে পেতে এই platform টি দারুণ সাহায্য করেছে। সবকিছু খুব সহজ এবং নিরাপদ।",
            rating: 5,
        },
        {
            name: "Nasrin Akter",
            location: "Sylhet",
            text: "Professional service with affordable rates. Highly recommended for anyone looking for care services.",
            rating: 5,
        },
    ];

    return (
        <section id="testimonials" className="py-16 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Clients Say</h2>
                    <p className="text-lg text-gray-600">Real feedback from satisfied families</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div key={index} className="bg-white p-6 rounded-lg shadow-md">
                            <div className="flex mb-4">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <span key={i} className="text-yellow-400 text-xl">
                                        ⭐
                                    </span>
                                ))}
                            </div>

                            <p className="text-gray-700 mb-4 italic">&quot;{testimonial.text}&quot;</p>

                            <div className="border-t pt-4">
                                <p className="font-semibold">{testimonial.name}</p>
                                <p className="text-sm text-gray-500">{testimonial.location}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <div className="inline-flex items-center space-x-8 text-center">
                        <div>
                            <p className="text-4xl font-bold text-blue-600">500+</p>
                            <p className="text-gray-600">Happy Families</p>
                        </div>
                        <div>
                            <p className="text-4xl font-bold text-blue-600">100+</p>
                            <p className="text-gray-600">Verified Caregivers</p>
                        </div>
                        <div>
                            <p className="text-4xl font-bold text-blue-600">98%</p>
                            <p className="text-gray-600">Satisfaction Rate</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
