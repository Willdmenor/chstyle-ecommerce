import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ShoppingBag } from 'lucide-react';

export default function ProductCard({ product }) {
  return (
    <Card className="group border-0 shadow-none hover:shadow-lg transition-shadow duration-300">
      <Link to={`/product/${product.id}`}>
        <div className="aspect-square overflow-hidden bg-neutral-100">
          {product.imageUrl ? (
            <img src={product.imageUrl} alt={product.name} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
          ) : (
            <div className="flex h-full items-center justify-center text-neutral-400">CH</div>
          )}
        </div>
      </Link>
      <CardContent className="p-4">
        <p className="text-xs font-medium uppercase tracking-widest text-neutral-500">{product.category}</p>
        <h3 className="mt-1 font-semibold text-lg truncate">{product.name}</h3>
        <p className="mt-1 text-lg font-bold">R$ {product.price.toFixed(2)}</p>
        <Button variant="outline" size="sm" className="mt-3 w-full gap-2" asChild>
          <Link to={`/product/${product.id}`}>
            <ShoppingBag className="h-4 w-4" /> Ver detalhes
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}