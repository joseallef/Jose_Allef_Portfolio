import { WrapperMain } from '@components/commons/Main';
import { About } from '@components/screens/Home/About';
import { ContactCta } from '@components/screens/Home/ContactCta';
import { Experience } from '@components/screens/Home/Experience';
import { FeaturedProject } from '@components/screens/Home/FeaturedProject';
import { Hero } from '@components/screens/Home/Hero';
import { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function Home() {
  return (
    <WrapperMain>
      <Hero />
      <FeaturedProject />
      <Experience />
      <About />
      <ContactCta />
    </WrapperMain>
  );
}
