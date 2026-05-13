import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useState } from 'react';

export default function AdminProducts() {
  const queryClient = useQueryClient();
  const { data: products, isLoading } = useQuery({
    queryKey: ['admin-products'],
    queryFn: () => api.getProducts()
  });

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [form, setForm] = useState({
    name: '', description: '', price: '', category: '', stock: '', featured: false, image: null
  });

  const resetForm = () => setForm({ name: '', description: '', price: '', category: '', stock: '', featured: false, image: null });

  const openEdit = (product) => {
    setEditProduct(product);
    setForm({
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category || '',
      stock: product.stock,
      featured: product.featured,
      image: null
    });
    setDialogOpen(true);
  };

  const createMutation = useMutation({
    mutationFn: () => {
      const fd = { ...form };
      if (!fd.image) delete fd.image;
      return api.createProduct(fd);
    },
    onSuccess: () => { queryClient.invalidateQueries(['admin-products']); setDialogOpen(false); resetForm(); }
  });

  const updateMutation = useMutation({
    mutationFn: () => api.updateProduct(editProduct.id, form),
    onSuccess: () => { queryClient.invalidateQueries(['admin-products']); setDialogOpen(false); setEditProduct(null); resetForm(); }
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => api.deleteProduct(id),
    onSuccess: () => queryClient.invalidateQueries(['admin-products'])
  });

  const handleSubmit = () => {
    if (editProduct) updateMutation.mutate();
    else createMutation.mutate();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">Produtos</h2>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => { setEditProduct(null); resetForm(); }}>Novo Produto</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editProduct ? 'Editar Produto' : 'Novo Produto'}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <Input placeholder="Nome" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
              <Input placeholder="Descrição" value={form.description} onChange={e => setForm({...form, description: e.target.value})} />
              <Input placeholder="Preço" type="number" step="0.01" value={form.price} onChange={e => setForm({...form, price: e.target.value})} />
              <Input placeholder="Categoria" value={form.category} onChange={e => setForm({...form, category: e.target.value})} />
              <Input placeholder="Estoque" type="number" value={form.stock} onChange={e => setForm({...form, stock: e.target.value})} />
              <div className="flex items-center gap-2">
                <input type="checkbox" checked={form.featured} onChange={e => setForm({...form, featured: e.target.checked})} />
                <label>Destaque</label>
              </div>
              <Input type="file" onChange={e => setForm({...form, image: e.target.files[0]})} />
              <Button onClick={handleSubmit}>{editProduct ? 'Atualizar' : 'Criar'}</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Imagem</TableHead>
            <TableHead>Nome</TableHead>
            <TableHead>Preço</TableHead>
            <TableHead>Categoria</TableHead>
            <TableHead>Estoque</TableHead>
            <TableHead>Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products?.map(product => (
            <TableRow key={product.id}>
              <TableCell>
                <img src={product.imageUrl || '/placeholder.png'} className="h-10 w-10 object-cover rounded" />
              </TableCell>
              <TableCell>{product.name}</TableCell>
              <TableCell>R$ {product.price.toFixed(2)}</TableCell>
              <TableCell>{product.category}</TableCell>
              <TableCell>{product.stock}</TableCell>
              <TableCell className="space-x-2">
                <Button size="sm" variant="outline" onClick={() => openEdit(product)}>Editar</Button>
                <Button size="sm" variant="destructive" onClick={() => deleteMutation.mutate(product.id)}>Excluir</Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}