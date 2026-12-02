import Hero from '@/components/hero';
import Services from '@/components/services';
import Work from '@/components/work';
import Engagement from '@/components/engagement';
import Experience from '@/components/experience';
import Stack from '@/components/stack';
import OpenSource from '@/components/open-source';
import Credentials from '@/components/credentials';
import Contact from '@/components/contact';
import Footer from '@/components/footer';

export default function Home() {
  return (
    <main id="top" className="min-h-screen">
      <Hero />
      <Services />
      <Work />
      <Engagement />
      <Experience />
      <Stack />
      <OpenSource />
      <Credentials />
      <Contact />
      <Footer />
    </main>
  );
}
