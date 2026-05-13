import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { api } from '@/api';
import ProductCard from '@/components/ProductCard';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

export default function Home() {
  const { data: products, isLoading } = useQuery({
    queryKey: ['featuredProducts'],
    queryFn: () => api.getProducts({ featured: true })
  });

  return (
    <div>
      <section className="relative bg-neutral-950 text-white">
        <div className="container flex flex-col items-center justify-center py-32 text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">ELEVAÇÃO<br/>DO ESTILO</h1>
          <p className="mt-6 max-w-xl text-lg text-neutral-400">
            Peças exclusivas que traduzem atitude e sofisticação. Conheça a nova coleção CH STYLE.
          </p>
          <Button size="lg" className="mt-8" asChild>
            <Link to="/products">Ver Coleção</Link>
          </Button>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
      </section>

      <section className="container py-16">
        <h2 className="text-3xl font-bold mb-10">Destaques</h2>
        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[1,2,3,4].map(i => <Skeleton key={i} className="aspect-square rounded-xl" />)}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {products?.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
        <div className="mt-10 text-center">
          <Button variant="outline" asChild>
            <Link to="/products">Ver todos os produtos</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}