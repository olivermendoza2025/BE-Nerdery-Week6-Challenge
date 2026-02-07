import prisma from '../prisma';

type CreateProductInput = {
  name: string;
  description?: string;
  stock: number;
  price: number;
};

export class ProductService {
  static async getById(id: string) {
    return prisma.product.findUnique({
      where: { id },
    });
  }

  static async getByIdAndClient(id: string, clientId: string) {
    return prisma.product.findFirst({
      where: { id, clientId },
    });
  }

  static async create(clientId: string, data: CreateProductInput) {
    return prisma.product.create({
      data: {
        clientId,
        ...data,
      },
    });
  }

  static async update(id: string, clientId: string, data: Partial<CreateProductInput>) {
    const product = await this.getByIdAndClient(id, clientId);
    if (!product) {
      throw new Error('Product not found or does not belong to this client');
    }
    return prisma.product.update({
      where: { id },
      data,
    });
  }

  static async delete(id: string, clientId: string) {
    const product = await this.getByIdAndClient(id, clientId);
    if (!product) {
      throw new Error('Product not found or does not belong to this client');
    }
    return prisma.product.delete({
      where: { id },
    });
  }

  static async disable(id: string, clientId: string) {
    const product = await this.getByIdAndClient(id, clientId);
    if (!product) {
      throw new Error('Product not found or does not belong to this client');
    }
    return prisma.product.update({
      where: { id },
      data: { isActive: false },
    });
  }
}
