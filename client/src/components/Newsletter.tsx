import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Newsletter signup:", email);
    setEmail("");
  };

  return (
    <section className="py-16 bg-muted/50">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-4" data-testid="text-newsletter-title">
          Join Our Newsletter
        </h2>
        <p className="text-muted-foreground mb-6" data-testid="text-newsletter-description">
          Subscribe to get special offers, free giveaways, and updates on new arrivals.
        </p>
        <form onSubmit={handleSubmit} className="flex gap-2 max-w-md mx-auto">
          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            data-testid="input-newsletter-email"
          />
          <Button type="submit" data-testid="button-newsletter-submit">
            Subscribe
          </Button>
        </form>
      </div>
    </section>
  );
}
