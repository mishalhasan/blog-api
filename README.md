# Blog Post API

## Table of Contents

1. [Project Overview](#project-overview)
2. [Project Structure](#project-structure)
3. [Setup & Installation](#setup--installation)
4. [Running the API](#running-the-api)
5. [Available Endpoints](#available-endpoints)
6. [Testing](#testing)
7. [Error Handling](#error-handling)
8. [API Documentation](#api-documentation)
9. [License](#license)

---

## Project Overview

The **Blog Post API** is a Node.js/Express application for managing users and blog posts. It provides full CRUD operations for both **users** and **posts**, along with a **health check endpoint** and **API documentation endpoint**.

This API is designed for easy testing and learning purposes.

---

## Project Structure

```
blog-api-project/
├── app.js
├── package.json
├── .env
├── Blog-Post-API.postman_collection.json
├── routes/
│   ├── posts.js
│   └── users.js
├── controllers/
│   ├── postsController.js
│   └── usersController.js
├── middleware/
│   └── errorHandler.js
└── apiDocs.js
```

- `app.js` – main Express app entry point
- `routes/` – contains API routes
- `controllers/` – contains route handlers
- `middleware/` – custom middleware (e.g., error handling)
- `.env` – environment variables (e.g., `PORT`)
- `apiDocs.js` – structured documentation of all API endpoints

---

## Setup & Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/mishalhasan/blog-api
   cd blog-api-project
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

   This will automatically install all required packages like `express`, `dotenv`, `nodemon`, etc.

3. **Set up your `.env` file**

   ```txt
   SERVER_PORT=3000
   ```

   Adjust the port if needed.

4. **Start the server**

   ```bash
   npm start
   ```

   Or if using `nodemon` for development:

   ```bash
   npm run dev
   ```

---

## Running the API

Once the server is running, you can access:

- API root: `http://localhost:3000/`
- Health check: `http://localhost:3000/health`

All API routes are prefixed with `/api`:

- Users: `/api/users`
- Posts: `/api/posts`

---

## Available Endpoints

**Users**

- `GET /api/users` – Get all users
- `GET /api/users/:id` – Get user by ID
- `POST /api/users` – Create a user
- `PUT /api/users/:id` – Update a user
- `DELETE /api/users/:id` – Delete a user

**Posts**

- `GET /api/posts` – Get all posts
- `GET /api/posts/:id` – Get post by ID
- `POST /api/posts` – Create a post
- `PUT /api/posts/:id` – Update a post
- `DELETE /api/posts/:id` – Delete a post

**Other**

- `GET /health` – Health check endpoint
- `GET /` – API documentation

> For full request/response examples, see [`apiDocs.js`](./apiDocs.js).

---

## Testing

Automated tests are included. To run the tests:

```bash
npm run test
```

The tests validate:

- User creation, updates, retrieval, and deletion
- Post creation, updates, retrieval, and deletion
- Validation error handling
- Status codes for all endpoints

Make sure to have the server **running** before executing the tests, as they rely on the API being accessible.

---

## Error Handling

- Validation errors return **HTTP 400**
- Not found resources return **HTTP 404**
- Unexpected server errors return **HTTP 500**

Example JSON error format:

```json
{
  "error": {
    "message": "Validation error. Name is required",
    "statusCode": 400
  }
}
```

---

## API Documentation

The `/` route serves a high-level summary of the API based on `apiDocs.js`.
You can use `apiDocs.js` as a reference for:

- Full endpoint paths
- Request and response body examples
- Parameter requirements

It's ideal for automated testing and Postman collection usage.

---

## License

MIT License
