import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/api';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { ShoppingBag } from 'lucide-react';

export default function ProductDetail() {
  const { id } = useParams();
  const { dispatch } = useCart();
  const { data: product, isLoading } = useQuery({
    queryKey: ['product', id],
    queryFn: () => api.getProduct(id)
  });

  if (isLoading) return (
    <div className="container py-16 flex gap-8">
      <Skeleton className="h-96 w-96 rounded-xl" />
      <div className="flex-1 space-y-4">
        <Skeleton className="h-8 w-3/4" />
        <Skeleton className="h-6 w-1/4" />
        <Skeleton className="h-20 w-full" />
        <Skeleton className="h-10 w-32" />
      </div>
    </div>
  );

  if (!product) return <div className="container py-16">Produto não encontrado</div>;

  return (
    <div className="container py-12">
      <div className="flex flex-col md:flex-row gap-10">
        <div className="md:w-1/2">
          <div className="aspect-square bg-neutral-100 overflow-hidden rounded-xl">
            {product.imageUrl ? (
              <img src={product.imageUrl} alt={product.name} className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full items-center justify-center text-4xl text-neutral-400">CH</div>
            )}
          </div>
        </div>
        <div className="md:w-1/2 flex flex-col justify-center">
          <p className="text-sm uppercase tracking-widest text-neutral-500">{product.category}</p>
          <h1 className="text-4xl font-bold mt-2">{product.name}</h1>
          <p className="text-2xl font-bold mt-4">R$ {product.price.toFixed(2)}</p>
          <p className="text-neutral-600 mt-6 leading-relaxed">{product.description}</p>
          <Button 
            className="mt-8 w-full md:w-auto gap-2"
            size="lg"
            onClick={() => dispatch({ type: 'ADD_ITEM', payload: product })}
          >
            <ShoppingBag className="h-5 w-5" /> Adicionar ao carrinho
          </Button>
        </div>
      </div>
    </div>
  );
}