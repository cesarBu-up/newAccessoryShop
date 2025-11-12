import { useState } from 'react';
import FilterSidebar from '../FilterSidebar';

export default function FilterSidebarExample() {
  const [selectedCategories, setSelectedCategories] = useState(['Jewelry']);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 300]);

  return (
    <div className="w-64">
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
    </div>
  );
}
