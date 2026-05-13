import { useCart } from '@/context/CartContext';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import CartItem from '@/components/CartItem';

export default function Cart() {
  const { cart, total, dispatch } = useCart();

  if (cart.items.length === 0) {
    return (
      <div className="container py-20 text-center">
        <h2 className="text-2xl font-bold">Seu carrinho está vazio</h2>
        <p className="mt-2 text-neutral-500">Adicione produtos para continuar</p>
        <Button className="mt-6" asChild>
          <Link to="/products">Ver Produtos</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container py-12">
      <h1 className="text-3xl font-bold mb-8">Carrinho</h1>
      <div className="flex flex-col lg:flex-row gap-10">
        <div className="flex-1">
          {cart.items.map(item => (
            <CartItem key={item.id} item={item} />
          ))}
          <Button variant="ghost" onClick={() => dispatch({ type: 'CLEAR_CART' })} className="mt-4">
            Limpar carrinho
          </Button>
        </div>
        <div className="lg:w-80">
          <div className="rounded-xl border p-6 space-y-4">
            <h3 className="text-lg font-semibold">Resumo</h3>
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>R$ {total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>R$ {total.toFixed(2)}</span>
            </div>
            <Button className="w-full" size="lg" asChild>
              <Link to="/checkout">Finalizar Compra</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}