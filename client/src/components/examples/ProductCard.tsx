import ProductCard from '../ProductCard';
import productImage from '@assets/generated_images/Product_necklace_d9ed6e1c.png';

export default function ProductCardExample() {
  return (
    <div className="w-64">
      <ProductCard
        id="1"
        name="Gold Layered Necklace"
        price={89.99}
        image={productImage}
        onAddToCart={(id) => console.log('Added to cart:', id)}
      />
    </div>
  );
}
