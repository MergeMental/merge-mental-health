import PageLayout from '../components/PageLayout';
import Hero from '../sections/Hero';
import QuoteBand from '../sections/QuoteBand';
import Welcome from '../sections/Welcome';
import Principles from '../sections/Principles';
import SoftQuote from '../sections/SoftQuote';
import PoemQuote from '../sections/PoemQuote';
import Contact from '../sections/Contact';

export default function Home() {
  return (
    <PageLayout showContactCta={false}>
      <Hero />
      <QuoteBand />
      <Welcome />
      <Principles />
      <SoftQuote />
      <PoemQuote />
      <Contact />
    </PageLayout>
  );
}
