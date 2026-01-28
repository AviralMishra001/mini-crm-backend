# Mini CRM Backend

A RESTful API backend for a mini CRM system built with NestJS, Prisma, and PostgreSQL. Features include customer management, authentication with JWT, and API documentation with Swagger.

## 🚀 Features

- Customer CRUD operations
- JWT-based authentication
- Role-based access control
- PostgreSQL database with Prisma ORM
- Swagger API documentation
- Input validation
- Error handling

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v18 or higher)
- npm or yarn
- PostgreSQL database

## 🛠️ Setup Instructions

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd mini-crm-backend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Variables

Create a `.env` file in the root directory and add the following variables (see `.env.example` for reference):

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/mini_crm?schema=public"

# JWT Configuration
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
JWT_EXPIRATION="7d"

# Server
PORT=3000
NODE_ENV="development"
```

**Important**: Replace the database credentials with your actual PostgreSQL credentials.

### 4. Database Setup

#### Generate Prisma Client

```bash
npx prisma generate
```

#### Run Database Migrations

```bash
npx prisma migrate dev --name init
```

This will:
- Create the database if it doesn't exist
- Run all migrations
- Create the necessary tables

#### (Optional) Seed the Database

If you have a seed file, run:

```bash
npx prisma db seed
```

#### View Database in Prisma Studio

```bash
npx prisma studio
```

This opens a GUI at `http://localhost:5555` to view/edit your data.

## 🏃 Running the Application

### Development Mode

```bash
npm run start:dev
```

The server will start on `http://localhost:3000` (or the PORT specified in `.env`)

### Production Mode

```bash
# Build the application
npm run build

# Start the production server
npm run start:prod
```

### Debug Mode

```bash
npm run start:debug
```

## 📚 API Documentation

Once the server is running, access the Swagger documentation at:

```
http://localhost:3000/api/docs
```

This interactive documentation allows you to:
- View all available endpoints
- Test API requests directly from the browser
- See request/response schemas
- Understand authentication requirements

## 🔑 Authentication

The API uses JWT (JSON Web Tokens) for authentication. To access protected routes:

1. Register a new user or login via `/auth/register` or `/auth/login`
2. Copy the JWT token from the response
3. In Swagger, click "Authorize" button and paste: `Bearer <your-token>`
4. Or include in request headers: `Authorization: Bearer <your-token>`

## 📡 API Endpoints

### Authentication
- `POST /auth/register` - Register a new user
- `POST /auth/login` - Login and get JWT token

### Customers
- `GET /customers` - Get all customers (with pagination)
- `GET /customers/:id` - Get customer by ID
- `POST /customers` - Create new customer
- `PUT /customers/:id` - Update customer
- `DELETE /customers/:id` - Delete customer

### Users
- `GET /users/profile` - Get current user profile
- `PUT /users/profile` - Update user profile

## 🧪 Testing API with Postman

### Option 1: Import Postman Collection

Import the `postman_collection.json` file included in this repository:

1. Open Postman
2. Click "Import" button
3. Select `postman_collection.json`
4. The collection will be loaded with all endpoints

### Option 2: Manual cURL Commands

#### Register a new user
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "StrongPassword123!",
    "name": "John Doe"
  }'
```

#### Login
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "StrongPassword123!"
  }'
```

#### Create a customer (requires authentication)
```bash
curl -X POST http://localhost:3000/customers \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your-jwt-token>" \
  -d '{
    "name": "Jane Smith",
    "email": "jane@example.com",
    "phone": "+1234567890",
    "company": "Acme Corp"
  }'
```

#### Get all customers
```bash
curl -X GET http://localhost:3000/customers \
  -H "Authorization: Bearer <your-jwt-token>"
```

#### Get customer by ID
```bash
curl -X GET http://localhost:3000/customers/1 \
  -H "Authorization: Bearer <your-jwt-token>"
```

#### Update customer
```bash
curl -X PUT http://localhost:3000/customers/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your-jwt-token>" \
  -d '{
    "name": "Jane Smith Updated",
    "phone": "+0987654321"
  }'
```

#### Delete customer
```bash
curl -X DELETE http://localhost:3000/customers/1 \
  -H "Authorization: Bearer <your-jwt-token>"
```

## 🗂️ Project Structure

```
mini-crm-backend/
├── src/
│   ├── auth/              # Authentication module
│   ├── customers/         # Customer management module
│   ├── users/             # User management module
│   ├── prisma/            # Prisma service
│   ├── guards/            # Auth guards
│   ├── decorators/        # Custom decorators
│   ├── dto/               # Data transfer objects
│   └── main.ts            # Application entry point
├── prisma/
│   ├── schema.prisma      # Database schema
│   └── migrations/        # Database migrations
├── .env                   # Environment variables (create this)
├── .env.example           # Environment variables example
├── package.json           # Dependencies
└── README.md             # This file
```

## 🛠️ Available Scripts

```bash
# Development
npm run start:dev          # Start in watch mode
npm run start:debug        # Start in debug mode

# Production
npm run build             # Build the application
npm run start:prod        # Start production server

# Code Quality
npm run lint              # Lint code
npm run format            # Format code with Prettier

# Testing
npm run test              # Run unit tests
npm run test:watch        # Run tests in watch mode
npm run test:cov          # Generate coverage report
npm run test:e2e          # Run end-to-end tests

# Database
npx prisma generate       # Generate Prisma client
npx prisma migrate dev    # Run migrations
npx prisma studio         # Open Prisma Studio
npx prisma db push        # Push schema changes
```

## 🐛 Troubleshooting

### Database Connection Issues
- Verify PostgreSQL is running
- Check DATABASE_URL in `.env` file
- Ensure database exists: `createdb mini_crm`

### Migration Errors
```bash
# Reset database (WARNING: deletes all data)
npx prisma migrate reset

# Create a new migration
npx prisma migrate dev --name <migration-name>
```

### Port Already in Use
```bash
# Change PORT in .env file or kill the process
lsof -ti:3000 | xargs kill -9  # On Mac/Linux
```

## 📦 Tech Stack

- **Framework**: NestJS
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: JWT (Passport)
- **Validation**: class-validator, class-transformer
- **Documentation**: Swagger/OpenAPI
- **Language**: TypeScript

## 🔒 Security Considerations

- Passwords are hashed using bcrypt
- JWT tokens expire after 7 days (configurable)
- Input validation on all endpoints
- Environment variables for sensitive data
- CORS enabled (configure for production)

## 📧 Contact

**Developer**: Aviral Mishra  
**Email**: aviralm84@gmail.com  
**GitHub**: https://github.com/AviralMishra001  
**LinkedIn**: https://www.linkedin.com/in/aviral-mishra-3a007b313/
