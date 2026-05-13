import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Menu, User } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { cart } = useCart();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link to="/" className="text-2xl font-bold tracking-tight">
            CH<span className="text-neutral-400">STYLE</span>
          </Link>
          <nav className="hidden md:flex gap-6 text-sm font-medium text-neutral-600">
            <Link to="/" className="hover:text-black transition">Início</Link>
            <Link to="/products" className="hover:text-black transition">Produtos</Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/cart" className="relative">
            <Button variant="ghost" size="icon">
              <ShoppingCart className="h-5 w-5" />
              {cart.items.length > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-black text-xs text-white">
                  {cart.items.length}
                </span>
              )}
            </Button>
          </Link>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <nav className="flex flex-col gap-4 mt-8">
                <Link to="/" onClick={() => setOpen(false)} className="text-lg font-medium">Início</Link>
                <Link to="/products" onClick={() => setOpen(false)} className="text-lg font-medium">Produtos</Link>
                <Link to="/cart" onClick={() => setOpen(false)} className="text-lg font-medium">Carrinho</Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}