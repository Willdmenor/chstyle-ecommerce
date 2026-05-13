const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

async function main() {
  // Cria admin
  const adminPassword = await bcrypt.hash('admin123', 10);
  await prisma.user.upsert({
    where: { email: 'admin@chstyle.com' },
    update: {},
    create: {
      email: 'admin@chstyle.com',
      password: adminPassword,
      name: 'Admin CH',
      role: 'admin'
    }
  });

  // Produtos de exemplo
  const products = [
    { name: 'Camiseta Oversized Preta', description: 'Camiseta em algodão premium, modelagem oversized.', price: 149.90, imageUrl: '/uploads/placeholder.png', category: 'camisetas', stock: 20, featured: true },
    { name: 'Jaqueta Corta Vento', description: 'Jaqueta corta vento com capuz, tecido tecnológico.', price: 329.90, imageUrl: '/uploads/placeholder.png', category: 'jaquetas', stock: 15, featured: true },
    { name: 'Calça Cargo Bege', description: 'Calça cargo com bolsos utilitários, algodão pesado.', price: 249.90, imageUrl: '/uploads/placeholder.png', category: 'calcas', stock: 10, featured: false },
    { name: 'Bermuda Esportiva', description: 'Bermuda de tactel, cós com cordão, ideal para treino.', price: 119.90, imageUrl: '/uploads/placeholder.png', category: 'bermudas', stock: 30, featured: false }
  ];

  for (let p of products) {
    await prisma.product.create({ data: p });
  }

  console.log('Seed executado com sucesso');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });