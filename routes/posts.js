const express = require("express");
const router = express.Router();
const postsController = require("../controllers/postsController");

router.get("/", postsController.getAllPosts); // localhost:3000/posts
router.post("/", postsController.createPost); // localhost:3000/posts
router.get("/:id", postsController.getPostById); // localhost:3000/posts/1
router.put("/:id", postsController.updatePost); // localhost:3000/posts/1
router.delete("/:id", postsController.deletePost); // localhost:3000/posts/1

module.exports = router;
