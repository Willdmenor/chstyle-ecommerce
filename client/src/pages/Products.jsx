import { useQuery } from '@tanstack/react-query';
import { api } from '@/api';
import ProductCard from '@/components/ProductCard';
import { Skeleton } from '@/components/ui/skeleton';

export default function Products() {
  const { data: products, isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: () => api.getProducts()
  });

  return (
    <div className="container py-12">
      <h1 className="text-4xl font-bold mb-2">Todos os Produtos</h1>
      <p className="text-neutral-500 mb-10">Encontre o que combina com você</p>
      {isLoading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[1,2,3,4,5,6,7,8].map(i => <Skeleton key={i} className="aspect-square rounded-xl" />)}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {products?.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}