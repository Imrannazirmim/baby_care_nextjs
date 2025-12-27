export default function About() {
  return (
    <section id="about" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">About Care.xyz</h2>
          <p className="text-lg text-gray-700 mb-8">
            Care.xyz একটি বিশ্বস্ত প্ল্যাটফর্ম যা আপনার প্রিয়জনদের জন্য সেরা যত্ন সেবা প্রদান করে। 
            আমরা শিশু, বৃদ্ধ এবং অসুস্থ ব্যক্তিদের জন্য পেশাদার এবং অভিজ্ঞ caregiver খুঁজে দিতে সাহায্য করি।
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-blue-600 text-4xl mb-4">🛡️</div>
              <h3 className="text-xl font-semibold mb-2">Verified Caregivers</h3>
              <p className="text-gray-600">All our caregivers are background-checked and certified</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-blue-600 text-4xl mb-4">⏰</div>
              <h3 className="text-xl font-semibold mb-2">24/7 Availability</h3>
              <p className="text-gray-600">Book services anytime, any day of the week</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-blue-600 text-4xl mb-4">💰</div>
              <h3 className="text-xl font-semibold mb-2">Affordable Rates</h3>
              <p className="text-gray-600">Transparent pricing with no hidden charges</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}