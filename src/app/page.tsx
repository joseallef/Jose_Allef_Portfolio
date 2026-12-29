import { WrapperMain } from '@components/commons/Main';
import { About } from '@components/screens/Home/About';
import { ContactCta } from '@components/screens/Home/ContactCta';
import { Experience } from '@components/screens/Home/Experience';
import { FeaturedProjects } from '@components/screens/Home/FeaturedProjects';
import { Hero } from '@components/screens/Home/Hero';
import { Skills } from '@components/screens/Home/Skills';
import { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function Home() {
  return (
    <WrapperMain>
      <Hero />
      <FeaturedProjects />
      <Experience />
      <Skills />
      <About />
      <ContactCta />
    </WrapperMain>
  );
}
