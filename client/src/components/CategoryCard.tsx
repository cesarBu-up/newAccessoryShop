import { Link } from "wouter";
import { Card } from "@/components/ui/card";

interface CategoryCardProps {
  name: string;
  image: string;
  link: string;
}

export default function CategoryCard({ name, image, link }: CategoryCardProps) {
  return (
    <Link href={link}>
      <Card className="group relative overflow-hidden aspect-square hover-elevate active-elevate-2 cursor-pointer" data-testid={`card-category-${name.toLowerCase()}`}>
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
          style={{ backgroundImage: `url(${image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        <div className="absolute inset-0 flex items-end p-6">
          <h3 className="text-2xl font-semibold text-white" data-testid={`text-category-${name.toLowerCase()}`}>
            {name}
          </h3>
        </div>
      </Card>
    </Link>
  );
}
