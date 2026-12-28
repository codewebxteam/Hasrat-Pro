export interface DooderaArtifact {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  edition: string;
  image: string;
  alt: string;
  summary: string;
  materialPrimary: string;
  materialAccent: string;
  dimensions: string;
  finishNote: string;
  philosophy: string;
}

export const DOODERA_ARTIFACTS: DooderaArtifact[] = [
  {
    id: 'form-01',
    index: '01',
    title: 'Monolith Sphere',
    subtitle: 'Architectural Equilibrium',
    edition: 'Series I • 01 / 25',
    image: '/images/doodera-form.jpg',
    alt: 'Floating velvety matte Deep Olive spherical sculpture sliced by satin brushed Champagne Beige orbital blades',
    summary:
      'A velvety anodized sphere suspended inside precision-milled concentric fins — engineered to turn silence into sculptural weight.',
    materialPrimary: 'Anodized Deep Olive Alloy (#3E4A3F)',
    materialAccent: 'Brushed Champagne Beige Fins (#E6D8C3)',
    dimensions: '420 × 420 × 460 mm',
    finishNote: 'Micro-blasted matte core with satin hand-chamfered rims.',
    philosophy:
      'True futurism does not shout. It floats calmly in space, defined by the tension between shadow and a single warm line of light.',
  },
  {
    id: 'optics-02',
    index: '02',
    title: 'Smoked Optics',
    subtitle: 'Refractive Precision',
    edition: 'Series I • 02 / 25',
    image: '/images/doodera-optics.jpg',
    alt: 'Interlocking smoked Deep Olive crystal lenses and frosted architectural glass arcs encased in satin Champagne Beige rings',
    summary:
      'Curved architectural crystal lenses caged in interlocking machined arcs, bending warm ambient illumination into quiet caustics.',
    materialPrimary: 'Smoked Olive Optical Crystal',
    materialAccent: 'Satin Champagne Titanium Rings (#E6D8C3)',
    dimensions: '380 × 340 × 390 mm',
    finishNote: 'Frosted inner chamfers paired with optical-grade outer clarity.',
    philosophy:
      'Light is the oldest luxury material. We sculpt glass not to decorate a room, but to slow down how radiance travels across it.',
  },
  {
    id: 'kinetics-03',
    index: '03',
    title: 'Kinetic Ribbon',
    subtitle: 'Fluid Permanence',
    edition: 'Series I • 03 / 25',
    image: '/images/doodera-kinetics.jpg',
    alt: 'Continuous satin Champagne Beige metallic ribbons weaving through a curved matte Deep Olive architectural arch',
    summary:
      'An unbroken ribbon of brushed champagne alloy woven effortlessly through a monolithic olive ring — motion captured in stillness.',
    materialPrimary: 'Brushed Satin Champagne Metal (#E6D8C3)',
    materialAccent: 'Cast Matte Deep Olive Arch (#3E4A3F)',
    dimensions: '510 × 360 × 480 mm',
    finishNote: 'Directional linear brushing catching directional studio glow.',
    philosophy:
      'Every curve follows a continuous tangent with zero visual seams — expressing endless movement inside an unmistakable silhouette.',
  },
];
