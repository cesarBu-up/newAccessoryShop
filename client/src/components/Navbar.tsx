import { ShoppingCart, Search, User, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "wouter";
import { Badge } from "@/components/ui/badge";

interface NavbarProps {
  cartItemCount?: number;
  onCartClick?: () => void;
  onSearchToggle?: () => void;
}

export default function Navbar({ cartItemCount = 0, onCartClick, onSearchToggle }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <Button
              size="icon"
              variant="ghost"
              className="md:hidden"
              data-testid="button-menu"
            >
              <Menu className="h-5 w-5" />
            </Button>
            
            <Link href="/">
              <a className="font-bold text-xl tracking-tight" data-testid="link-home">
                LUXE
              </a>
            </Link>

            <nav className="hidden md:flex items-center gap-6">
              <Link href="/shop/jewelry">
                <a className="text-sm font-medium hover-elevate px-3 py-2 rounded-md" data-testid="link-jewelry">
                  Jewelry
                </a>
              </Link>
              <Link href="/shop/bags">
                <a className="text-sm font-medium hover-elevate px-3 py-2 rounded-md" data-testid="link-bags">
                  Bags
                </a>
              </Link>
              <Link href="/shop/watches">
                <a className="text-sm font-medium hover-elevate px-3 py-2 rounded-md" data-testid="link-watches">
                  Watches
                </a>
              </Link>
              <Link href="/shop/sunglasses">
                <a className="text-sm font-medium hover-elevate px-3 py-2 rounded-md" data-testid="link-sunglasses">
                  Sunglasses
                </a>
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <Button
              size="icon"
              variant="ghost"
              onClick={onSearchToggle}
              data-testid="button-search"
            >
              <Search className="h-5 w-5" />
            </Button>

            <Button
              size="icon"
              variant="ghost"
              data-testid="button-account"
            >
              <User className="h-5 w-5" />
            </Button>

            <Button
              size="icon"
              variant="ghost"
              className="relative"
              onClick={onCartClick}
              data-testid="button-cart"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartItemCount > 0 && (
                <Badge
                  className="absolute -top-1 -right-1 h-5 min-w-5 flex items-center justify-center p-0 px-1 text-xs"
                  data-testid="badge-cart-count"
                >
                  {cartItemCount}
                </Badge>
              )}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
