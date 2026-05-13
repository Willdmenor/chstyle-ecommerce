import { useCart } from '@/context/CartContext';
import { Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function CartItem({ item }) {
  const { dispatch } = useCart();

  return (
    <div className="flex gap-4 py-4 border-b">
      <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md bg-neutral-100">
        {item.imageUrl ? (
          <img src={item.imageUrl} alt={item.name} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center text-neutral-400">CH</div>
        )}
      </div>
      <div className="flex flex-1 flex-col">
        <h3 className="font-semibold">{item.name}</h3>
        <p className="text-sm text-neutral-500">R$ {item.price.toFixed(2)}</p>
        <div className="mt-auto flex items-center gap-2">
          <select
            value={item.quantity}
            onChange={(e) => dispatch({ type: 'UPDATE_QUANTITY', payload: { id: item.id, quantity: parseInt(e.target.value) } })}
            className="rounded-md border px-2 py-1 text-sm"
          >
            {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}</option>)}
          </select>
          <Button variant="ghost" size="icon" onClick={() => dispatch({ type: 'REMOVE_ITEM', payload: item.id })}>
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <div className="font-bold">R$ {(item.price * item.quantity).toFixed(2)}</div>
    </div>
  );
}