import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useEffect } from 'react';

export default function AdminDashboard() {
  const location = useLocation();
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    if (!user || user.role !== 'admin') navigate('/admin');
  }, [user]);

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/admin');
  };

  return (
    <div className="container py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Painel Admin</h1>
        <Button variant="outline" onClick={logout}>Sair</Button>
      </div>
      <div className="flex gap-4 mb-8">
        <Button variant={location.pathname === '/admin/dashboard' ? 'default' : 'outline'} asChild>
          <Link to="/admin/dashboard">Dashboard</Link>
        </Button>
        <Button variant={location.pathname === '/admin/products' ? 'default' : 'outline'} asChild>
          <Link to="/admin/products">Produtos</Link>
        </Button>
        <Button variant={location.pathname === '/admin/orders' ? 'default' : 'outline'} asChild>
          <Link to="/admin/orders">Pedidos</Link>
        </Button>
      </div>
      <Outlet />
    </div>
  );
}