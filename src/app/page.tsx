import React from 'react';
import Hero from '@/components/Sections/Hero';
import ScrollingStatement from '@/components/Sections/ScrollingStatement';
import Services from '@/components/Sections/Services';
import FeaturedWork from '@/components/Sections/FeaturedWork';
import BrandPhilosophy from '@/components/Sections/BrandPhilosophy';
import Process from '@/components/Sections/Process';
import Testimonials from '@/components/Sections/Testimonials';
import Contact from '@/components/Sections/Contact';

export default function Home() {
  return (
    <main className="flex-1 w-full flex flex-col">
      <Hero />
      <ScrollingStatement />
      <Services />
      <FeaturedWork />
      <BrandPhilosophy />
      <Process />
      <Testimonials />
      <Contact />
    </main>
  );
}
