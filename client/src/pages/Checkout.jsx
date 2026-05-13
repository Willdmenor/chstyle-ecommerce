import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { api } from '@/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useNavigate } from 'react-router-dom';

export default function Checkout() {
  const { cart, total, dispatch } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', address: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const order = await api.createOrder({
        items: cart.items.map(item => ({
          productId: item.id,
          quantity: item.quantity,
          price: item.price
        })),
        total
      });
      dispatch({ type: 'CLEAR_CART' });
      navigate('/products');
      alert('Pedido realizado com sucesso!');
    } catch (err) {
      alert('Erro ao finalizar pedido');
    } finally {
      setLoading(false);
    }
  };

  if (cart.items.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="container py-12 max-w-2xl">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-1">Nome completo</label>
          <Input required value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <Input type="email" required value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Endereço</label>
          <Input required value={form.address} onChange={e => setForm({...form, address: e.target.value})} />
        </div>
        <div className="border-t pt-4">
          <div className="flex justify-between font-bold text-lg mb-4">
            <span>Total</span>
            <span>R$ {total.toFixed(2)}</span>
          </div>
          <Button type="submit" size="lg" className="w-full" disabled={loading}>
            {loading ? 'Processando...' : 'Confirmar Pedido'}
          </Button>
        </div>
      </form>
    </div>
  );
}