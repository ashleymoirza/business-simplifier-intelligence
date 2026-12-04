import HeroSection from '@/components/HeroSection';
import HowItWorks from '@/components/HowItWorks';
import PackageCards from '@/components/PackageCards';
import FAQ from '@/components/FAQ';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <HeroSection />
      <HowItWorks />
      <PackageCards />
      <FAQ />
      <Footer />
    </main>
  );
}
