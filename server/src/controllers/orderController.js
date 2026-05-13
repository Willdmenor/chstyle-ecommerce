const prisma = require('../config/db');

exports.create = async (req, res) => {
  try {
    const { items, total, userId } = req.body;
    const order = await prisma.order.create({
      data: {
        userId: userId || null,
        total,
        items: {
          create: items.map(item => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price
          }))
        }
      },
      include: { items: true }
    });
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: 'Erro ao criar pedido' });
  }
};

exports.getAll = async (req, res) => {
  const orders = await prisma.order.findMany({
    include: { items: { include: { product: true } }, user: { select: { name: true, email: true } } }
  });
  res.json(orders);
};

exports.getById = async (req, res) => {
  const order = await prisma.order.findUnique({
    where: { id: parseInt(req.params.id) },
    include: { items: { include: { product: true } } }
  });
  if (!order) return res.status(404).json({ message: 'Pedido não encontrado' });
  res.json(order);
};