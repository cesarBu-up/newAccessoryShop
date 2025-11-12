import Hero from '../Hero';
import heroImage from '@assets/generated_images/Hero_lifestyle_accessories_display_79c0e620.png';

export default function HeroExample() {
  return (
    <Hero
      image={heroImage}
      title="Elevate Your Style"
      subtitle="Discover our curated collection of premium accessories designed for the modern individual"
      ctaText="Shop Collection"
      ctaLink="/shop"
    />
  );
}
