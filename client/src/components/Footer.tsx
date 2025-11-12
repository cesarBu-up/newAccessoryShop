import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "wouter";
import { SiInstagram, SiFacebook, SiX } from "react-icons/si";

export default function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          <div className="lg:col-span-2">
            <h3 className="font-bold text-xl mb-4" data-testid="text-footer-brand">LUXE</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Premium accessories for the modern lifestyle. Curated with care, delivered with excellence.
            </p>
            <div className="flex gap-2">
              <Button size="icon" variant="ghost" data-testid="button-instagram">
                <SiInstagram className="h-5 w-5" />
              </Button>
              <Button size="icon" variant="ghost" data-testid="button-facebook">
                <SiFacebook className="h-5 w-5" />
              </Button>
              <Button size="icon" variant="ghost" data-testid="button-twitter">
                <SiX className="h-5 w-5" />
              </Button>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Shop</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/shop/jewelry"><a className="hover:text-foreground" data-testid="link-footer-jewelry">Jewelry</a></Link></li>
              <li><Link href="/shop/bags"><a className="hover:text-foreground" data-testid="link-footer-bags">Bags</a></Link></li>
              <li><Link href="/shop/watches"><a className="hover:text-foreground" data-testid="link-footer-watches">Watches</a></Link></li>
              <li><Link href="/shop/sunglasses"><a className="hover:text-foreground" data-testid="link-footer-sunglasses">Sunglasses</a></Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/contact"><a className="hover:text-foreground">Contact Us</a></Link></li>
              <li><Link href="/shipping"><a className="hover:text-foreground">Shipping Info</a></Link></li>
              <li><Link href="/returns"><a className="hover:text-foreground">Returns</a></Link></li>
              <li><Link href="/faq"><a className="hover:text-foreground">FAQ</a></Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/about"><a className="hover:text-foreground">About Us</a></Link></li>
              <li><Link href="/careers"><a className="hover:text-foreground">Careers</a></Link></li>
              <li><Link href="/privacy"><a className="hover:text-foreground">Privacy Policy</a></Link></li>
              <li><Link href="/terms"><a className="hover:text-foreground">Terms of Service</a></Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © 2025 Luxe Accessories. All rights reserved.
            </p>
            <div className="flex gap-2 text-xs text-muted-foreground">
              <span>Visa</span>
              <span>•</span>
              <span>Mastercard</span>
              <span>•</span>
              <span>Amex</span>
              <span>•</span>
              <span>PayPal</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
