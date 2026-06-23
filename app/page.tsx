import { Navbar } from '@/components/landing/Navbar';
import { Hero } from '@/components/landing/Hero';
import { ProductOS } from '@/components/landing/ProductOS';
import { HowItWorks } from '@/components/landing/HowItWorks';
import { Workspaces } from '@/components/landing/Workspaces';
import { Testimonials } from '@/components/landing/Testimonials';
import { Mission } from '@/components/landing/Mission';
import { Footer } from '@/components/landing/Footer';

export default function LandingPage() {
  return (
    <main className="bg-navy-950">
      <Navbar />
      <Hero />
      <ProductOS />
      <HowItWorks />
      <Workspaces />
      <Testimonials />
      <Mission />
      <Footer />
    </main>
  );
}
