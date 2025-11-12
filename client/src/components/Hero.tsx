import { Button } from "@/components/ui/button";
import { Link } from "wouter";

interface HeroProps {
  image: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
}

export default function Hero({ image, title, subtitle, ctaText, ctaLink }: HeroProps) {
  return (
    <section className="relative h-[70vh] min-h-[500px] w-full overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${image})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50" />
      
      <div className="relative h-full max-w-7xl mx-auto px-4 flex items-center justify-center">
        <div className="text-center text-white space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight" data-testid="text-hero-title">
            {title}
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto" data-testid="text-hero-subtitle">
            {subtitle}
          </p>
          <Link href={ctaLink}>
            <Button
              size="lg"
              variant="outline"
              className="mt-4 bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/20"
              data-testid="button-hero-cta"
            >
              {ctaText}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
