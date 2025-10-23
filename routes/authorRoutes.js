const express = require("express");
const router = express.Router();
const {
  createAuthor,
  getAuthors,
  getAuthorById,
  updateAuthor,
  deleteAuthor,
} = require("../controllers/authorController");

router.post("/post_author", createAuthor);
router.get("/get_author", getAuthors);
router.get("/get_one_author:id", getAuthorById);
router.put("/update_author:id", updateAuthor);
router.delete("/delete_author:id", deleteAuthor);

module.exports = router;
