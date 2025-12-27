import Link from 'next/link';

export default function Services({ services }) {
  return (
    <section id="services" className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
          <p className="text-lg text-gray-600">Choose the perfect care service for your needs</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service) => (
            <div key={service._id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
              <div className="h-48 bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                <span className="text-6xl">{getServiceIcon(service.slug)}</span>
              </div>
              
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">{service.name}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <p className="text-sm text-gray-500">From</p>
                    <p className="text-xl font-bold text-blue-600">৳{service.pricePerHour}/hour</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Per Day</p>
                    <p className="text-xl font-bold text-blue-600">৳{service.pricePerDay}</p>
                  </div>
                </div>
                
                <Link 
                  href={`/service/${service._id}`}
                  className="block w-full bg-blue-600 text-white text-center py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function getServiceIcon(slug) {
  const icons = {
    'baby-care': '👶',
    'elderly-care': '👴',
    'sick-care': '🏥'
  };
  return icons[slug] || '🏥';
}