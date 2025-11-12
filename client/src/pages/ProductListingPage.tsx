import { useState } from "react";
import { useRoute } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import ProductCard from "@/components/ProductCard";
import FilterSidebar from "@/components/FilterSidebar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { fetchProducts, fetchCart, addToCart, updateCartItem, removeFromCart } from "@/lib/api";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function ProductListingPage() {
  const [, params] = useRoute("/shop/:category");
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    params?.category ? [params.category.charAt(0).toUpperCase() + params.category.slice(1)] : []
  );
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
  const [sortBy, setSortBy] = useState("featured");
  const { toast } = useToast();

  const { data: allProducts = [], isLoading } = useQuery({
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

  const filteredProducts = allProducts.filter(product => {
    if (selectedCategories.length > 0 && !selectedCategories.includes(product.category)) {
      return false;
    }
    const price = parseFloat(product.price);
    if (price < priceRange[0] || price > priceRange[1]) {
      return false;
    }
    return true;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    const priceA = parseFloat(a.price);
    const priceB = parseFloat(b.price);
    
    if (sortBy === "price-low") return priceA - priceB;
    if (sortBy === "price-high") return priceB - priceA;
    if (sortBy === "name") return a.name.localeCompare(b.name);
    return 0;
  });

  const cartItems = cartData.map(item => ({
    id: item.id,
    name: item.product?.name || '',
    price: parseFloat(item.product?.price || '0'),
    image: item.product?.image || '',
    quantity: item.quantity,
  }));

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onCartClick={() => setCartOpen(true)}
      />

      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2" data-testid="text-page-title">
              {params?.category 
                ? `${params.category.charAt(0).toUpperCase() + params.category.slice(1)}`
                : 'All Products'}
            </h1>
            <p className="text-muted-foreground" data-testid="text-product-count">
              {sortedProducts.length} products
            </p>
          </div>

          <div className="flex gap-8">
            <aside className="hidden lg:block w-64 flex-shrink-0">
              <FilterSidebar
                selectedCategories={selectedCategories}
                priceRange={priceRange}
                onCategoryChange={(category, checked) => {
                  if (checked) {
                    setSelectedCategories([...selectedCategories, category]);
                  } else {
                    setSelectedCategories(selectedCategories.filter(c => c !== category));
                  }
                }}
                onPriceChange={setPriceRange}
              />
            </aside>

            <div className="flex-1">
              <div className="flex justify-end mb-6">
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-48" data-testid="select-sort">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="featured">Featured</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="name">Name</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {isLoading ? (
                <div className="text-center py-12 text-muted-foreground">Loading products...</div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  {sortedProducts.map(product => (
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
