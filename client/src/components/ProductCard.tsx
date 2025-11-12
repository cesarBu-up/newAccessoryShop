import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";
import { Link } from "wouter";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  onAddToCart?: (id: string) => void;
}

export default function ProductCard({ id, name, price, image, onAddToCart }: ProductCardProps) {
  return (
    <Card className="group overflow-hidden hover-elevate" data-testid={`card-product-${id}`}>
      <CardContent className="p-0">
        <Link href={`/product/${id}`}>
          <div className="relative aspect-square overflow-hidden bg-muted">
            <img
              src={image}
              alt={name}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              data-testid={`img-product-${id}`}
            />
          </div>
        </Link>
        <div className="p-4 space-y-2">
          <Link href={`/product/${id}`}>
            <h3 className="font-medium truncate hover:text-primary" data-testid={`text-product-name-${id}`}>
              {name}
            </h3>
          </Link>
          <div className="flex items-center justify-between gap-2">
            <p className="text-2xl font-bold" data-testid={`text-product-price-${id}`}>
              ${price.toFixed(2)}
            </p>
            <Button
              size="icon"
              variant="ghost"
              onClick={() => onAddToCart?.(id)}
              data-testid={`button-add-to-cart-${id}`}
            >
              <ShoppingCart className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
