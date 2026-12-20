import { useEffect, useState } from 'react';
import ClothingRailHero from '@/components/ui/product-rail-gallery';
import { japonicaItems } from '../components/JaponicaRail';
import { usePageMeta } from '../lib/usePageMeta';
import '../styles/japonica-demo.css';

/** The Japonica rail on its own, twice: as it behaves by default, and always showing the whole rack. */
export default function JaponicaDemo() {
  usePageMeta();
  // The rail measures itself and runs layout effects, so it renders after mount.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return (
    <main className="jdemo">
      <header className="jdemo__head">
        <p className="jdemo__client">Japonica Works</p>
        <h1 className="jdemo__title">Clothing rail</h1>
      </header>

      <section className="jdemo__block" aria-labelledby="jdemo-swipe">
        <h2 id="jdemo-swipe" className="jdemo__label">Swipe view</h2>
        <p className="jdemo__note">On a phone the shirts stay large and you swipe along the rail. On a wider screen the whole rack shows.</p>
        <div className="jdemo__stage">
          {ready && <ClothingRailHero items={japonicaItems} hanger="none" defaultActive={0} carouselScale={0.64} caption="Hover or tap a piece to turn it. Click or tap it again to see the front and back." />}
        </div>
      </section>

      <section className="jdemo__block" aria-labelledby="jdemo-full">
        <h2 id="jdemo-full" className="jdemo__label">Full rack</h2>
        <p className="jdemo__note">The whole rack at every screen size. On a phone the shirts are smaller.</p>
        <div className="jdemo__stage">
          {ready && <ClothingRailHero items={japonicaItems} hanger="none" defaultActive={0} minRailHeight={100} caption="Hover or tap a piece to turn it. Click or tap it again to see the front and back." />}
        </div>
      </section>
    </main>
  );
}
