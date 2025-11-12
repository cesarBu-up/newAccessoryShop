import { type Product, type CartItem } from "@shared/schema";

export interface CartItemWithProduct extends CartItem {
  product?: Product;
}

export async function fetchProducts(category?: string): Promise<Product[]> {
  const url = category ? `/api/products?category=${encodeURIComponent(category)}` : '/api/products';
  const response = await fetch(url);
  if (!response.ok) throw new Error('Failed to fetch products');
  return response.json();
}

export async function fetchProduct(id: string): Promise<Product> {
  const response = await fetch(`/api/products/${id}`);
  if (!response.ok) throw new Error('Failed to fetch product');
  return response.json();
}

export async function fetchCart(): Promise<CartItemWithProduct[]> {
  const response = await fetch('/api/cart');
  if (!response.ok) throw new Error('Failed to fetch cart');
  return response.json();
}

export async function addToCart(productId: string, quantity: number = 1): Promise<CartItem> {
  const response = await fetch('/api/cart', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ productId, quantity }),
  });
  if (!response.ok) throw new Error('Failed to add to cart');
  return response.json();
}

export async function updateCartItem(id: string, quantity: number): Promise<CartItem> {
  const response = await fetch(`/api/cart/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ quantity }),
  });
  if (!response.ok) throw new Error('Failed to update cart item');
  return response.json();
}

export async function removeFromCart(id: string): Promise<void> {
  const response = await fetch(`/api/cart/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('Failed to remove from cart');
}

export async function clearCart(): Promise<void> {
  const response = await fetch('/api/cart', {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('Failed to clear cart');
}
