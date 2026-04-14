const apiDocs = {
  title: "Blog Post API",
  info: {
    version: "1.0.0",
    description: "API for managing blog posts and users",
  },
  baseUrl: "http://localhost:3000/api",
  endpoints: [
    // Users
    {
      path: "/users",
      method: "GET",
      description: "Retrieve all users",
      response: [
        {
          id: 1,
          name: "Alice Johnson",
          email: "alice@example.com",
          role: "admin",
          createdAt: "2024-01-10T00:00:00.000Z",
        },
        {
          id: 2,
          name: "Bob Smith",
          email: "bob@example.com",
          role: "author",
          createdAt: "2024-01-12T00:00:00.000Z",
        },
      ],
    },
    {
      path: "/users/:id",
      method: "GET",
      description: "Retrieve a specific user by ID",
      response: {
        id: 1,
        name: "Alice Johnson",
        email: "alice@example.com",
        role: "admin",
        createdAt: "2024-01-10T00:00:00.000Z",
      },
    },
    {
      path: "/users",
      method: "POST",
      description: "Create a new user",
      request: {
        name: "string (required, min 2 chars)",
        email: "string (required, valid email)",
        role: "string (optional: admin, author, reader)",
      },
      response: {
        message: "User created successfully",
        user: {
          id: 3,
          name: "Carol Davis",
          email: "carol@example.com",
          role: "author",
          createdAt: "2024-01-14T00:00:00.000Z",
        },
      },
    },
    {
      path: "/users/:id",
      method: "PUT",
      description: "Update a user by ID",
      request: {
        name: "string (optional, min 2 chars)",
        email: "string (optional, valid email)",
        role: "string (optional: admin, author, reader)",
      },
      response: {
        message: "User updated successfully",
        updatedAt: "2024-01-20T12:00:00.000Z",
        user: {
          id: 1,
          name: "Alice Johnson",
          email: "alice@example.com",
          role: "admin",
          createdAt: "2024-01-10T00:00:00.000Z",
        },
      },
    },
    {
      path: "/users/:id",
      method: "DELETE",
      description: "Delete a user by ID",
      response: {
        message: "User deleted successfully",
        user: {
          id: 1,
          name: "Alice Johnson",
          email: "alice@example.com",
          role: "admin",
          createdAt: "2024-01-10T00:00:00.000Z",
        },
      },
    },

    // Posts
    {
      path: "/posts",
      method: "GET",
      description:
        "Retrieve all posts. Supports query parameter `published=true|false`",
      query: {
        published: "boolean (optional)",
      },
      response: [
        {
          id: 1,
          title: "Getting Started with Express.js",
          content:
            "Express.js is a minimal and flexible Node.js web application framework...",
          author: "Alice Johnson",
          published: true,
          createdAt: "2024-01-15T00:00:00.000Z",
        },
      ],
    },
    {
      path: "/posts/:id",
      method: "GET",
      description: "Retrieve a specific post by ID",
      response: {
        id: 1,
        title: "Getting Started with Express.js",
        content:
          "Express.js is a minimal and flexible Node.js web application framework...",
        author: "Alice Johnson",
        published: true,
        createdAt: "2024-01-15T00:00:00.000Z",
      },
    },
    {
      path: "/posts",
      method: "POST",
      description: "Create a new post",
      request: {
        title: "string (required, min 3 chars)",
        content: "string (required, min 10 chars)",
        author: "string (required)",
        published: "boolean (optional, default false)",
      },
      response: {
        message: "Post uploaded successfully",
        post: {
          id: 4,
          title: "New Post Title",
          content: "This is the content of the new post...",
          author: "Alice Johnson",
          published: false,
          createdAt: "2024-01-28T00:00:00.000Z",
        },
      },
    },
    {
      path: "/posts/:id",
      method: "PUT",
      description: "Update a post by ID",
      request: {
        title: "string (optional, min 3 chars)",
        content: "string (optional, min 10 chars)",
        author: "string (optional)",
        published: "boolean (optional)",
      },
      response: {
        message: "Post updated successfully",
        updatedAt: "2024-01-28T12:00:00.000Z",
        post: {
          id: 1,
          title: "Updated Title",
          content: "Updated content...",
          author: "Alice Johnson",
          published: true,
          createdAt: "2024-01-15T00:00:00.000Z",
        },
      },
    },
    {
      path: "/posts/:id",
      method: "DELETE",
      description: "Delete a post by ID",
      response: {
        message: "Successfully deleted post",
        post: {
          id: 1,
          title: "Getting Started with Express.js",
          content:
            "Express.js is a minimal and flexible Node.js web application framework...",
          author: "Alice Johnson",
          published: true,
          createdAt: "2024-01-15T00:00:00.000Z",
        },
      },
    },

    // Health
    {
      path: "/health",
      method: "GET",
      description: "Check API status",
      response: {
        status: "UP",
        timestamp: "2026-04-12T12:34:56Z",
        version: "1.0.0",
      },
    },

    // API Documentation
    {
      path: "/",
      method: "GET",
      description: "Get API documentation",
      response: {
        message: "Blog Post API",
        info: {
          version: "1.0.0",
          description: "API for managing blog posts and users",
        },
        baseUrl: "http://localhost:3000/api",
        endpoints: ["all endpoints listed above"],
      },
    },
  ],
};

module.exports = apiDocs;
