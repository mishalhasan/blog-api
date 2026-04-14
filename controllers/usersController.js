const { json } = require("express");

// Sample data
let users = [
  {
    id: 1,
    name: "Alice Johnson",
    email: "alice@example.com",
    role: "admin",
    createdAt: new Date("2024-01-10").toISOString(),
  },
  {
    id: 2,
    name: "Bob Smith",
    email: "bob@example.com",
    role: "author",
    createdAt: new Date("2024-01-12").toISOString(),
  },
  {
    id: 3,
    name: "Carol Davis",
    email: "carol@example.com",
    role: "author",
    createdAt: new Date("2024-01-14").toISOString(),
  },
];

const getAllUsers = (req, res, next) => {
  try {
    res.status(200).json({
      count: users.length,
      users: users,
    });
  } catch (error) {
    next(error);
  }
};

const getUserById = (req, res, next) => {
  try {
    const { id } = req.params;
    const user = users.find((user) => user.id === parseInt(id));

    if (!user) {
      const error = new Error(`User not found. No user found with id ${id}`);
      error.statusCode = 404;
      return next(error);
    }

    res.status(200).json({
      user: user,
    });
  } catch (error) {
    next(error);
  }
};

const createUser = (req, res, next) => {
  try {
    const { name, email, role = "author" } = req.body;

    // Validation
    if (!name || !email) {
      const error = new Error("Validation error. Name is required");
      error.statusCode = 400;
      return next(error);
    }

    if (name.length < 2) {
      const error = new Error(
        "Validation error. Name must be at least 2 characters",
      );
      error.statusCode = 400;
      return next(error);
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      const error = new Error(
        "Validation error. Please provide a valid email address",
      );
      error.statusCode = 400;
      return next(error);
    }

    //Check for existing user
    const existingUser = users.find(
      (user) => user.email.toLowerCase() === email.toLowerCase(),
    );
    if (existingUser) {
      const error = new Error("A user with this email address already exists");
      error.statusCode = 400;
      return next(error);
    }

    const viableRoles = ["admin", "author", "reader"];
    if (!viableRoles.includes(role.toLowerCase())) {
      const error = new Error(
        `Invalid role. A role can either be ${viableRoles.join(", ")}`,
      );
      error.statusCode = 400;
      return next(error);
    }

    const newUser = {
      id: users.length + 1,
      name,
      email,
      role,
      createdAt: new Date().toISOString(),
    };
    users.push(newUser);

    res.status(201).json({
      message: "User created successfully",
      user: newUser,
    });
  } catch (error) {
    next(error);
  }
};

const updateUser = (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, email, role } = req.body;
    const user = users.find((user) => user.id === parseInt(id));

    if (!user) {
      const error = new Error(`User not found. No user found with id ${id}`);
      error.statusCode = 404;
      return next(error);
    }

    if (name !== undefined && name.length < 2) {
      const error = new Error(
        `Validation error. Name must be at least 2 characters`,
      );
      error.statusCode = 400;
      return next(error);
    }

    if (email !== undefined) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        const error = new Error(
          "Validation error. Please provide a valid email address",
        );
        error.statusCode = 400;
        return next(error);
      }

      //Check for existing user
      const existingUser = users.find(
        (user) =>
          user.email.toLowerCase() === email.toLowerCase() &&
          user.id !== parseInt(id),
      );
      if (existingUser) {
        const error = new Error(
          "A user with this email address already exists",
        );
        error.statusCode = 400;
        return next(error);
      }
    }

    if (role !== undefined) {
      const viableRoles = ["admin", "author", "reader"];
      if (!viableRoles.includes(role.toLowerCase())) {
        const error = new Error(
          `Invalid role. A role can either be ${viableRoles.join(", ")}`,
        );
        error.statusCode = 400;
        return next(error);
      }
    }

    //Update relevant fields
    if (name !== undefined) user.name = name;
    if (email !== undefined) user.email = email;
    if (role !== undefined) user.role = role.toLowerCase();

    res.status(200).json({
      message: "User updated successfully",
      updatedAt: new Date().toISOString(),
      user: user,
    });
  } catch (error) {
    next(error);
  }
};

const deleteUser = (req, res, next) => {
  const { id } = req.params;
  const userIndex = users.findIndex((user) => user.id !== parseInt(id));

  if (userIndex === -1) {
    const error = new Error(`User not found. No user found with id ${id}`);
    error.statusCode = 404;
    return next(error);
  }

  const deletedUser = users.splice(userIndex, 1)[0];

  res.status(200).json({
    message: "User deleted successfully",
    user: deletedUser,
  });
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};
