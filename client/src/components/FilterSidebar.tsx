import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

interface FilterSidebarProps {
  selectedCategories: string[];
  priceRange: [number, number];
  onCategoryChange: (category: string, checked: boolean) => void;
  onPriceChange: (range: [number, number]) => void;
}

const categories = ["Jewelry", "Bags", "Watches", "Sunglasses"];

export default function FilterSidebar({
  selectedCategories,
  priceRange,
  onCategoryChange,
  onPriceChange,
}: FilterSidebarProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Filters</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="font-semibold mb-3">Category</h3>
          <div className="space-y-2">
            {categories.map((category) => (
              <div key={category} className="flex items-center gap-2">
                <Checkbox
                  id={category}
                  checked={selectedCategories.includes(category)}
                  onCheckedChange={(checked) =>
                    onCategoryChange(category, checked as boolean)
                  }
                  data-testid={`checkbox-category-${category.toLowerCase()}`}
                />
                <Label
                  htmlFor={category}
                  className="text-sm font-normal cursor-pointer"
                >
                  {category}
                </Label>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        <div>
          <h3 className="font-semibold mb-3">Price Range</h3>
          <div className="space-y-4">
            <Slider
              min={0}
              max={500}
              step={10}
              value={priceRange}
              onValueChange={(value) => onPriceChange(value as [number, number])}
              data-testid="slider-price-range"
            />
            <div className="flex justify-between text-sm text-muted-foreground">
              <span data-testid="text-price-min">${priceRange[0]}</span>
              <span data-testid="text-price-max">${priceRange[1]}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
