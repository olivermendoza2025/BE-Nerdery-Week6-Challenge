# My Store (GraphQL)

Express + GraphQL + Prisma (Postgres)

## Requirements

- **Node.js**: v18+ recommended
- **PostgreSQL** (local or remote)
- **npm** or **yarn**

## Libraries used

- `express` — HTTP server
- `apollo-server-express` — GraphQL server
- `prisma` & `@prisma/client` — ORM
- `class-validator` & `class-transformer` — input validation
- `uuid` — IDs & sample seeds
- `dotenv` — environment config
- `cors` — CORS middleware

## Project structure

- `prisma/` — Prisma schema + seed script
- `src/` — app source code
  - `resolvers/` — GraphQL typeDefs & resolvers
  - `services/` — business logic to access Prisma
  - `dtos/` — validation DTOs
  - `middleware/` — jwt & api-key helpers
  - `prisma.ts` — prisma client
  - `server.ts` — express + graphql server


## Data model

- **Client** — id, name, email
- **Product** — id, clientId, name, description, stock, price, isActive, createdAt, updatedAt
- **ApiKey** — id, clientId, key, expiration

## Setup / Run

### 1. Clone repo & enter folder
```bash
git clone https://github.com/YOUR_USER/my-store.git
```

### 2. Install dependencies:

```bash
npm install
# or
yarn install
```

### 3. Create a .env file in the project root with:

```bash
DATABASE_URL="postgresql://postgres:password@localhost:5432/store"
```

### 4. Seed initial data

```bash
npm run prisma:seed
```

### 5. Start dev server

```bash
npm run dev
```

### Additional Notes: 

GraphQL queries require an API key in the request header, but the API key retrieval endpoint is public.

### Testing with Postman

**Base URL**: `http://localhost:4000/graphql`

**Headers**:
```
x-api-key: api_key_clientA_1
Content-Type: application/json
```

### Mutations

#### 1. Create Product
```graphql
mutation {
  createProduct(input: {
    name: "product 1 created by oliver"
    stock: 10
    price: 100
    description: "testing creating functionality"
  }) {
    id
    name
    stock
    price
    description
    isActive
  }
}
```

#### 2. Update Product
```graphql
mutation {
  updateProduct(id: "dff88d25-ef19-463d-872e-7c7c25656b94", input: {
    name: "product 1 updated by oliver"
    price: 50
  }) {
    id
    name
    price
    description
    stock
    isActive
  }
}
```

#### 3. Disable Product
```graphql
mutation {
  disableProduct(id: "dff88d25-ef19-463d-872e-7c7c25656b94") {
    id
    name
    isActive
  }
}
```

#### 4. Delete Product
```graphql
mutation {
  deleteProduct(id: "dff88d25-ef19-463d-872e-7c7c25656b94") {
    id
    name
  }
}
```

### Queries

#### Get Product by ID
```graphql
query {
  getProductById(id: "dff88d25-ef19-463d-872e-7c7c25656b94") {
    id
    name
    stock
    price
    description
    isActive
  }
}
```