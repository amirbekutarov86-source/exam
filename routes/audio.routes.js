const { Router } = require("express");
const {
  getAllAuthors,
  search,
  getOneAuthor,
  addAuthor,
  updateAuthor,
  deleteAuthor,
} = require("../controllers/authorController");

const authorRouter = Router();

authorRouter.get("/get_all_authors", getAllAuthors);
authorRouter.get("/search", search);
authorRouter.get("/get_one_author/:id", getOneAuthor);
authorRouter.post("/add_author", addAuthor);
authorRouter.put("/update_author", updateAuthor);
authorRouter.delete("/delete_author", deleteAuthor);

module.exports = authorRouter;
