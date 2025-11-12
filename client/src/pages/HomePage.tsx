import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CategoryCard from "@/components/CategoryCard";
import ProductCard from "@/components/ProductCard";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import { fetchProducts, fetchCart, addToCart, updateCartItem, removeFromCart } from "@/lib/api";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import heroImage from '@assets/generated_images/Hero_lifestyle_accessories_display_79c0e620.png';
import jewelryImage from '@assets/generated_images/Jewelry_category_image_8ce74e3d.png';
import bagsImage from '@assets/generated_images/Bags_category_image_61a94e53.png';
import watchesImage from '@assets/generated_images/Watches_category_image_8a165127.png';
import sunglassesImage from '@assets/generated_images/Sunglasses_category_image_78c86924.png';

export default function HomePage() {
  const [cartOpen, setCartOpen] = useState(false);
  const { toast } = useToast();

  const { data: products = [], isLoading: productsLoading } = useQuery({
    queryKey: ['/api/products'],
    queryFn: () => fetchProducts(),
  });

  const { data: cartData = [] } = useQuery({
    queryKey: ['/api/cart'],
    queryFn: fetchCart,
  });

  const addToCartMutation = useMutation({
    mutationFn: (productId: string) => addToCart(productId, 1),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/cart'] });
      setCartOpen(true);
      toast({
        title: "Added to cart",
        description: "Item has been added to your cart",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to add item to cart",
        variant: "destructive",
      });
    },
  });

  const updateCartMutation = useMutation({
    mutationFn: ({ id, quantity }: { id: string; quantity: number }) =>
      updateCartItem(id, quantity),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/cart'] });
    },
  });

  const removeCartMutation = useMutation({
    mutationFn: (id: string) => removeFromCart(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/cart'] });
    },
  });

  const cartItems = cartData.map(item => ({
    id: item.id,
    name: item.product?.name || '',
    price: parseFloat(item.product?.price || '0'),
    image: item.product?.image || '',
    quantity: item.quantity,
  }));

  const bestSellers = products.slice(0, 8);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onCartClick={() => setCartOpen(true)}
      />

      <main className="flex-1">
        <Hero
          image={heroImage}
          title="Elevate Your Style"
          subtitle="Discover our curated collection of premium accessories designed for the modern individual"
          ctaText="Shop Collection"
          ctaLink="/shop"
        />

        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12" data-testid="text-categories-title">
              Shop by Category
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <CategoryCard name="Jewelry" image={jewelryImage} link="/shop/jewelry" />
              <CategoryCard name="Bags" image={bagsImage} link="/shop/bags" />
              <CategoryCard name="Watches" image={watchesImage} link="/shop/watches" />
              <CategoryCard name="Sunglasses" image={sunglassesImage} link="/shop/sunglasses" />
            </div>
          </div>
        </section>

        <section className="py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12" data-testid="text-bestsellers-title">
              Best Sellers
            </h2>
            {productsLoading ? (
              <div className="text-center py-12 text-muted-foreground">Loading products...</div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {bestSellers.map(product => (
                  <ProductCard
                    key={product.id}
                    id={product.id}
                    name={product.name}
                    price={parseFloat(product.price)}
                    image={product.image}
                    onAddToCart={(id) => addToCartMutation.mutate(id)}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <img
                  src={jewelryImage}
                  alt="Featured Collection"
                  className="w-full rounded-lg"
                  data-testid="img-featured-collection"
                />
              </div>
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold" data-testid="text-collection-title">
                  New Spring Collection
                </h2>
                <p className="text-lg text-muted-foreground" data-testid="text-collection-description">
                  Discover our latest arrivals featuring elegant designs and timeless pieces that complement any style. Handpicked with care for the discerning individual.
                </p>
                <a href="/shop">
                  <button className="inline-flex items-center justify-center rounded-md text-sm font-medium h-9 px-8 bg-primary text-primary-foreground hover-elevate active-elevate-2" data-testid="button-shop-now">
                    Shop Now
                  </button>
                </a>
              </div>
            </div>
          </div>
        </section>

        <Newsletter />
      </main>

      <Footer />

      <CartDrawer
        open={cartOpen}
        onOpenChange={setCartOpen}
        items={cartItems}
        onUpdateQuantity={(id, quantity) => updateCartMutation.mutate({ id, quantity })}
        onRemoveItem={(id) => removeCartMutation.mutate(id)}
        onCheckout={() => {
          console.log('Proceeding to checkout');
          setCartOpen(false);
        }}
      />
    </div>
  );
}
