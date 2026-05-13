const prisma = require('../config/db');

exports.getAll = async (req, res) => {
  const { featured, category } = req.query;
  let where = {};
  if (featured) where.featured = featured === 'true';
  if (category) where.category = category;
  const products = await prisma.product.findMany({ where });
  res.json(products);
};

exports.getById = async (req, res) => {
  const { id } = req.params;
  const product = await prisma.product.findUnique({ where: { id: parseInt(id) } });
  if (!product) return res.status(404).json({ message: 'Produto não encontrado' });
  res.json(product);
};

exports.create = async (req, res) => {
  try {
    const { name, description, price, category, stock, featured } = req.body;
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : '';
    const product = await prisma.product.create({
      data: { 
        name, 
        description, 
        price: parseFloat(price), 
        category, 
        stock: parseInt(stock || 0), 
        featured: featured === 'true',
        imageUrl 
      }
    });
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ message: 'Erro ao criar produto' });
  }
};

exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, price, category, stock, featured } = req.body;
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : undefined;
    const data = { name, description, price: parseFloat(price), category, stock: parseInt(stock), featured: featured === 'true' };
    if (imageUrl) data.imageUrl = imageUrl;
    const product = await prisma.product.update({
      where: { id: parseInt(id) },
      data
    });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: 'Erro ao atualizar produto' });
  }
};

exports.remove = async (req, res) => {
  try {
    await prisma.product.delete({ where: { id: parseInt(req.params.id) } });
    res.json({ message: 'Produto removido' });
  } catch (err) {
    res.status(500).json({ message: 'Erro ao remover produto' });
  }
};