import CategoryCard from '../CategoryCard';
import jewelryImage from '@assets/generated_images/Jewelry_category_image_8ce74e3d.png';

export default function CategoryCardExample() {
  return (
    <div className="w-64">
      <CategoryCard
        name="Jewelry"
        image={jewelryImage}
        link="/shop/jewelry"
      />
    </div>
  );
}
