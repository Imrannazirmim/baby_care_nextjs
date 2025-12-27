import Banner from '@/components/Banner';
import About from '@/components/About';
import Services from '@/components/Services';
import Testimonials from '@/components/Testimonials';
import { getAllServices, initializeServices } from '@/models/Service';

export const metadata = {
  title: 'Care.xyz - Home | Professional Care Services in Bangladesh',
  description: 'Care.xyz provides reliable baby sitting, elderly care, and sick people care services across Bangladesh. Book trusted caregivers today.',
  openGraph: {
    title: 'Care.xyz - Professional Care Services',
    description: 'Find trusted caregivers for your loved ones',
    type: 'website',
  },
};

export default async function HomePage() {
  // Initialize services if not already done
  await initializeServices();
  
  const services = await getAllServices();
  const serializedServices = JSON.parse(JSON.stringify(services));

  return (
    <>
      <Banner />
      <About />
      <Services services={serializedServices} />
      <Testimonials />
    </>
  );
}
