import { BaseLayout } from '../components/layout/BaseLayout';
import { CTA } from '../components/sections/CTA';
import { Hero } from '../components/sections/Hero';

export function Home() {
  return (
    <BaseLayout>
      <Hero />
      <CTA />
    </BaseLayout>
  );
}
