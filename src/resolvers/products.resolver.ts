import { gql } from 'apollo-server-express';
import { ProductService } from '../services/products.service';
import { ApiKeyService } from '../services/api-key.service';
import { validateDto } from '../utils/validations';
import { CreateProductDto } from '../dtos/products/create-product.dto';
import { UpdateProductDto } from '../dtos/products/update-product.dto';

// GraphQL typeDefs
export const typeDefs = gql`
  type Product {
    id: ID!
    name: String!
    description: String
    stock: Int!
    price: Float!
    isActive: Boolean!
    clientId: ID!
    createdAt: String
    updatedAt: String
  }

  input CreateProductInput {
    name: String!
    description: String
    stock: Int!
    price: Float!
  }

  input UpdateProductInput {
    name: String
    description: String
    stock: Int
    price: Float
  }

  type Query {
    getProductById(id: ID!): Product
  }

  type Mutation {
    createProduct(input: CreateProductInput!): Product!
    updateProduct(id: ID!, input: UpdateProductInput!): Product!
    deleteProduct(id: ID!): Product!
    disableProduct(id: ID!): Product!
  }
`;

// Resolvers
export const resolvers = {
  Query: {
    async getProductById(_: any, args: { id: string }, context: any) {
      const apiKey = context.apiKey;

      if (!apiKey) {
        throw new Error('Missing or invalid API key');
      }

      const product = await ProductService.getByIdAndClient(args.id, apiKey.clientId);

      if (!product) {
        throw new Error('Product not found for this client or does not exist');
      }
      
      return product;
    },
  },

  Mutation: {
    async createProduct(_: any, args: { input: any }, context: any) {
      const apiKey = context.apiKey;

      if (!apiKey) {
        throw new Error('Missing or invalid API key');
      }

      const dto = await validateDto(CreateProductDto, args.input);
      const product = await ProductService.create(apiKey.clientId, dto);
      return product;
    },

    async updateProduct(_: any, args: { id: string; input: any }, context: any) {
      const apiKey = context.apiKey;

      if (!apiKey) {
        throw new Error('Missing or invalid API key');
      }

      const dto = await validateDto(UpdateProductDto, args.input);
      const product = await ProductService.update(args.id, apiKey.clientId, dto);
      return product;
    },

    async deleteProduct(_: any, args: { id: string }, context: any) {
      const apiKey = context.apiKey;

      if (!apiKey) {
        throw new Error('Missing or invalid API key');
      }

      const product = await ProductService.delete(args.id, apiKey.clientId);
      return product;
    },

    async disableProduct(_: any, args: { id: string }, context: any) {
      const apiKey = context.apiKey;

      if (!apiKey) {
        throw new Error('Missing or invalid API key');
      }

      const product = await ProductService.disable(args.id, apiKey.clientId);
      return product;
    },
  },
};
