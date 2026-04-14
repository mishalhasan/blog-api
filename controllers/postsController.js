// Sample data
let posts = [
  {
    id: 1,
    title: "Getting Started with Express.js",
    content:
      "Express.js is a minimal and flexible Node.js web application framework that provides a robust set of features for web and mobile applications.",
    author: "Alice Johnson",
    createdAt: new Date("2024-01-15").toISOString(),
    published: true,
  },
  {
    id: 2,
    title: "Understanding RESTful APIs",
    content:
      "REST (Representational State Transfer) is an architectural style for designing networked applications. RESTful APIs use HTTP requests to perform CRUD operations.",
    author: "Bob Smith",
    createdAt: new Date("2024-01-20").toISOString(),
    published: true,
  },
  {
    id: 3,
    title: "JavaScript Best Practices",
    content:
      "Writing clean, maintainable JavaScript code is essential for building robust applications. Here are some best practices to follow.",
    author: "Carol Davis",
    createdAt: new Date("2024-01-25").toISOString(),
    published: false,
  },
];

const getAllPosts = (req, res) => {
  try {
    const { published } = req.query;
    let publishedPosts = posts;

    if (published !== undefined) {
      publishedPosts = posts.filter(
        (post) => String(post.published) === published,
      );
    }
    
    res.json({
      count: publishedPosts.length,
      posts: publishedPosts,
    });
  } catch (error) {
    res.status(500).json({
      error: "Failed to retrieve posts",
      message: error.message,
    });
  }
};

const getPostById = (req, res) => {
  try {
    const { id } = req.params;

    if (isNaN(parseInt(id))) {
      return res.status(400).json({
        error: "Invalid Id",
        message: "Id must be a number",
        received: id,
      });
    }

    const post = posts.find((post) => post.id === parseInt(id));

    if (!post) {
      return res.status(404).json({
        error: "Post not found",
        message: `No post exists with ID ${id}`,
      });
    }

    res.status(200).json({
      post: post,
    });
  } catch (error) {
    res.status(500).json({
      error: "Failed to retrieve post with id",
      message: error.message,
    });
  }
};

const createPost = (req, res) => {
  try {
    const { title, content, author, published = false } = req.body;

    // Validation
    if (!title || !content || !author) {
      return res.status(400).json({
        error: "One or more required fields is missing",
        message: "Title, content, and author are required",
        received: { title, content, author, published },
      });
    }

    if (title.length < 3) {
      return res.status(400).json({
        error: "Validation error",
        message: "Title must be at least 3 characters",
      });
    }

    if (content.length < 10) {
      return res.status(400).json({
        error: "Validation error",
        message: "Content must be at least 10 characters",
      });
    }

    if (published === undefined) {
      published = false;
    }
    const post = {
      id: posts.length + 1,
      title,
      content,
      author,
      createdAt: new Date().toISOString(),
      published,
    };

    posts.push(post);

    res.status(201).json({
      message: "Post uploaded successfully",
      post: post,
    });
  } catch (error) {
    res.status(500).json({
      error: "Failed to upload post",
      message: error.message,
    });
  }
};

const updatePost = (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, author, published } = req.body;

    const post = posts.find((post) => post.id === parseInt(id));

    if (!post) {
      return res.status(404).json({
        error: "Post not found",
        message: `No post exists with ID ${id}`,
      });
    }

    // Validation

    if (title !== undefined && title.length < 3) {
      return res.status(400).json({
        error: "Validation error",
        message: "Title must be at least 3 characters",
      });
    }

    if (content !== undefined && content.length < 10) {
      return res.status(400).json({
        error: "Validation error",
        message: "Content must be at least 10 characters",
      });
    }

    //Update post, & track updates

    const updated = {};

    if (title !== undefined) post.title = updated.title = title;

    if (content !== undefined) post.content = updated.content = content;

    if (author !== undefined) post.author = updated.author = author;

    if (published !== undefined)
      post.published = updated.published = Boolean(published);

    res.status(200).json({
      message: "Post updated successfully",
      post: post,
      updated,
      updatedAt: new Date().toISOString(),
    });
  } catch (error) {
    res.status(500).json({
      error: "Failed to update post",
      message: error.message,
    });
  }
};

const deletePost = (req, res) => {
  const { id } = req.params;
  const postIndx = posts.findIndex((post) => post.id === parseInt(id));

  if (postIndx === -1) {
    return res.status(404).json({
      error: "Post not found",
      message: `No post exists with ID ${id}`,
    });
  }

  const deletedPost = posts[postIndx];
  posts.splice(postIndx, 1);

  res.status(200).json({
    message: "Successfuly deleted post",
    post: deletedPost,
  });
};

module.exports = {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
};
