# Student Management Backend

Simple REST API for student management built with:
- Node.js + Express
- TypeScript
- Prisma ORM
- PostgreSQL
- Zod validation

## Features
- CRUD APIs for students
- UUID-based student IDs
- Soft delete (`isDeleted`, `deletedAt`)
- Pagination + search
- Request validation and centralized error responses

## Project Structure
- `src/controllers` - HTTP handlers
- `src/services` - business logic
- `src/repositories` - Prisma data access
- `src/validations` - Zod validation rules
- `prisma` - schema and migrations

## Prerequisites
- Node.js 18+
- PostgreSQL

## Environment Variables
Create `.env`:

```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/studentdb?schema=public"
PORT=5000
```

## Install and Run
```bash
npm install
npx prisma generate
npx prisma migrate deploy
npm run dev
```

API base URL:
`http://localhost:5000`

## API Endpoints
### Create Student
- `POST /students`

Body:
```json
{
  "name": "Mayur",
  "email": "mayur@example.com",
  "age": 22,
  "parentName": "Suresh"
}
```

### Get Students (pagination + search)
- `GET /students?page=1&limit=10&search=mayur`

### Get Student By ID
- `GET /students/:id`

### Update Student
- `PUT /students/:id`

Body (all fields optional):
```json
{
  "name": "Updated Name",
  "email": "updated@example.com",
  "age": 23,
  "parentName": "Updated Parent"
}
```

### Soft Delete Student
- `DELETE /students/:id`

Response:
```json
{
  "message": "Student deleted"
}
```

## Validation Rules
- `id` must be a valid UUID
- `name` required (create), max 50 chars
- `email` required (create), valid format, max 50 chars
- `parentName` required (create), max 50 chars
- `age` required (create), number, integer, `0 <= age <= 999`
- Duplicate email returns `409`

## Error Response Format
```json
{
  "status": "error",
  "message": "Error message here"
}
```

## Build
```bash
npm run build
```
