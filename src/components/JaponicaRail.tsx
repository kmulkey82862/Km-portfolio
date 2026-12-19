import { useEffect, useState } from 'react';
import ClothingRailHero, { type RailGarment } from '@/components/ui/product-rail-gallery';

// Cut-outs live in public/media/japonica, each on the rail's 200 × 285 photo canvas (800 × 1141 px).
// Backs are the same photo with the print removed, so front and back turn at the same size.
const src = (slug: string, side: 'front' | 'back') => `/media/japonica/${slug}-${side}.webp`;

const piece = (slug: string, item: Omit<RailGarment, 'id' | 'image' | 'backImage'>, printOnBack = false): RailGarment => ({
  id: slug,
  ...item,
  // The hoodie's print is on the back, so it hangs print side out.
  image: src(slug, printOnBack ? 'back' : 'front'),
  backImage: src(slug, printOnBack ? 'front' : 'back'),
});

export const japonicaItems: RailGarment[] = [
  piece('orchid-crop', { name: 'Crop tee · Orchid', kind: 'tee', color: '#DFA9CE', description: 'Navy Japonica Works logo with the Work. Make. Meet. line.', details: ['Comfort Colors', 'Cropped', 'Front print'] }),
  piece('navy-tee', { name: 'Tee · Navy', kind: 'tee', color: '#2B3A84', description: 'Taupe inline logo on navy with a darker collar.', details: ['Front print'] }),
  piece('black-box-tee', { name: 'Tee · Black, boxed logo', kind: 'tee', color: '#151515', description: 'Grey inline logo in a box frame with the tagline set into the bottom rule.', details: ['Front print'] }),
  piece('olive-tee', { name: 'Tee · Olive', kind: 'tee', color: '#7B7A5C', description: 'Pink inline logo with the tagline between two rules.', details: ['Front print'] }),
  piece('white-ringer', { name: 'Ringer tee · White and navy', kind: 'tee', color: '#EEEDEA', trim: '#24305E', description: 'One-line logo in slate on a white ringer with navy trim.', details: ['Ringer', 'Front print'] }),
  piece('midnight-box-tee', { name: 'Tee · Midnight, boxed logo', kind: 'tee', color: '#1E2640', description: 'Mauve boxed logo on midnight navy.', details: ['Front print'] }),
  piece('olive-hoodie', { name: 'Hoodie · Olive', kind: 'hoodie', color: '#6F7560', description: 'Charcoal boxed logo across the back.', details: ['Back print'] }, true),
  piece('gold-dog-park', { name: 'Daisy Dog Park tee · Gold', kind: 'tee', color: '#D9B867', description: 'Brown Daisy Dog Park lockup with the park name and 1333 Japonica St. address in navy.', details: ['Front print'] }),
  piece('black-dog-park', { name: 'Daisy Dog Park tee · Black', kind: 'tee', color: '#1D1D1D', description: 'White Daisy Dog Park lockup with the address in pink.', details: ['Front print'] }),
];

/** Rendered after mount: the rail measures itself and runs layout effects, so it isn't prerendered. */
export default function JaponicaRail() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return (
    <section className="dgroup jrail" aria-labelledby="dg-japonica">
      <header className="dgroup__head">
        <div>
          <p className="dgroup__client">Japonica Works</p>
          <h3 id="dg-japonica" className="dgroup__title">
            Shirt and hoodie mockups
          </h3>
        </div>
        <span className="dgroup__count">{japonicaItems.length} pieces</span>
      </header>
      <div className="jrail__stage">
        {ready && <ClothingRailHero items={japonicaItems} hanger="wood" caption="Hover or tap a piece to turn it. Click to see the front and back." />}
      </div>
    </section>
  );
}
