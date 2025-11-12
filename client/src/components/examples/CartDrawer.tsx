import { useState } from 'react';
import CartDrawer from '../CartDrawer';
import { Button } from '@/components/ui/button';
import productImage1 from '@assets/generated_images/Product_necklace_d9ed6e1c.png';
import productImage2 from '@assets/generated_images/Product_leather_bag_8a80573f.png';

export default function CartDrawerExample() {
  const [open, setOpen] = useState(true);
  const [items, setItems] = useState([
    { id: '1', name: 'Gold Layered Necklace', price: 89.99, image: productImage1, quantity: 1 },
    { id: '2', name: 'Leather Crossbody Bag', price: 129.99, image: productImage2, quantity: 2 },
  ]);

  return (
    <div className="p-4">
      <Button onClick={() => setOpen(true)}>Open Cart</Button>
      <CartDrawer
        open={open}
        onOpenChange={setOpen}
        items={items}
        onUpdateQuantity={(id, quantity) => {
          setItems(items.map(item => item.id === id ? { ...item, quantity } : item));
        }}
        onRemoveItem={(id) => {
          setItems(items.filter(item => item.id !== id));
        }}
        onCheckout={() => console.log('Checkout')}
      />
    </div>
  );
}
