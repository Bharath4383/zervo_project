const User = require("./User");
const Author = require("./Author");
const Book = require("./Book");

Author.hasMany(Book, {
  foreignKey: "authorId",
  onDelete: "CASCADE",
});

Book.belongsTo(Author, {
  foreignKey: "authorId",
});

module.exports = {
  User,
  Author,
  Book,
};