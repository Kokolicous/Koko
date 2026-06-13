import { About } from '../sections/About';
import { Work } from '../sections/Work';
import { CaseStudies } from '../sections/CaseStudies';
import { Skills } from '../sections/Skills';
import { Experience } from '../sections/Experience';
import { Education } from '../sections/Education';
import { Awards } from '../sections/Awards';
import { Contact } from '../sections/Contact';
import { Hero } from '../sections/Hero';

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Work />
      <CaseStudies />
      <Skills />
      <Experience />
      <Education />
      <Awards />
      <Contact />
    </main>
  );
}
