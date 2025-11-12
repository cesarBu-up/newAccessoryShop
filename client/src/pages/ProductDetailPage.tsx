import { useState } from "react";
import { useRoute } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import { Button } from "@/components/ui/button";
import { Minus, Plus } from "lucide-react";
import { fetchProduct, fetchCart, addToCart, updateCartItem, removeFromCart } from "@/lib/api";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function ProductDetailPage() {
  const [, params] = useRoute("/product/:id");
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [cartOpen, setCartOpen] = useState(false);
  const { toast } = useToast();

  const { data: product, isLoading } = useQuery({
    queryKey: ['/api/products', params?.id],
    queryFn: () => fetchProduct(params?.id || ''),
    enabled: !!params?.id,
  });

  const { data: cartData = [] } = useQuery({
    queryKey: ['/api/cart'],
    queryFn: fetchCart,
  });

  const addToCartMutation = useMutation({
    mutationFn: () => addToCart(params?.id || '', quantity),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/cart'] });
      setCartOpen(true);
      setQuantity(1);
      toast({
        title: "Added to cart",
        description: `${quantity} item(s) added to your cart`,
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

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar
          cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
          onCartClick={() => setCartOpen(true)}
        />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center py-12 text-muted-foreground">Loading product...</div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar
          cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
          onCartClick={() => setCartOpen(true)}
        />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center py-12">Product not found</div>
        </main>
        <Footer />
      </div>
    );
  }

  const displayImages = product.images.length > 0 ? product.images : [product.image];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onCartClick={() => setCartOpen(true)}
      />

      <main className="flex-1 py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-4">
              <div className="aspect-square rounded-lg overflow-hidden bg-muted">
                <img
                  src={displayImages[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  data-testid="img-product-main"
                />
              </div>
              {displayImages.length > 1 && (
                <div className="grid grid-cols-3 gap-4">
                  {displayImages.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`aspect-square rounded-md overflow-hidden bg-muted hover-elevate active-elevate-2 ${
                        selectedImage === index ? 'ring-2 ring-primary' : ''
                      }`}
                      data-testid={`button-thumbnail-${index}`}
                    >
                      <img
                        src={image}
                        alt={`${product.name} ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold mb-2" data-testid="text-product-name">
                  {product.name}
                </h1>
                <p className="text-sm text-muted-foreground" data-testid="text-product-category">
                  {product.category}
                </p>
              </div>

              <div className="text-3xl font-bold" data-testid="text-product-price">
                ${parseFloat(product.price).toFixed(2)}
              </div>

              <p className="text-muted-foreground leading-relaxed" data-testid="text-product-description">
                {product.description}
              </p>

              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Quantity</label>
                  <div className="flex items-center gap-3">
                    <Button
                      size="icon"
                      variant="outline"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      data-testid="button-decrease-quantity"
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="w-12 text-center font-medium" data-testid="text-quantity">
                      {quantity}
                    </span>
                    <Button
                      size="icon"
                      variant="outline"
                      onClick={() => setQuantity(Math.min(product.inStock, quantity + 1))}
                      data-testid="button-increase-quantity"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <Button
                  size="lg"
                  className="w-full"
                  onClick={() => addToCartMutation.mutate()}
                  disabled={addToCartMutation.isPending}
                  data-testid="button-add-to-cart"
                >
                  {addToCartMutation.isPending ? 'Adding...' : 'Add to Cart'}
                </Button>

                <div className="text-sm text-muted-foreground" data-testid="text-stock-info">
                  {product.inStock} items in stock
                </div>
              </div>

              <div className="border-t pt-6 space-y-2 text-sm">
                <p className="flex justify-between">
                  <span className="text-muted-foreground">Free shipping</span>
                  <span>On orders over $100</span>
                </p>
                <p className="flex justify-between">
                  <span className="text-muted-foreground">Returns</span>
                  <span>30-day return policy</span>
                </p>
                <p className="flex justify-between">
                  <span className="text-muted-foreground">Delivery</span>
                  <span>3-5 business days</span>
                </p>
              </div>
            </div>
          </div>
        </div>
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
