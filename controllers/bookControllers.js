// const pool = require('../lib/prisma');
import prisma from "../lib/prisma";
exports.createBook = async (req, res) => {
  const { title, author, published_year } = req.body;
  try {
    const book = await prisma.book.create({
      data: {
        title,
        author,
        publishedYear: published_year
      }
    })
    res.status(201).json(book)
  } catch (error) {
    console.error("Error creating book:", error)
    res.status(500).json({ error: "Internal server error" })
  }

  const result = await pool.query(
    'INSERT INTO books (title, author, published_year) VALUES ($1, $2, $3) RETURNING *',
    [title, author, published_year]
  );
  res.status(201).json(result.rows[0]);
};
// PUT http://localhost:3000/books/3 
exports.updateBook = async (req, res) => {
  const { id } = req.params
  const { title, author, published_year } = req.body

  try {
    const book = await prisma.book.update({
      where: { id: Number(id) },
      data: {
        title,
        author,
        publishedYear: published_year
      }
    })
    res.json(book)
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: "Book not found" })
    }
    console.error("Error updating book:", error)
    res.status(500).json({ error: "Internal server error" })
  }
}
// DELETE http://localhost:3000/books/3 
exports.deleteBook = async (req, res) => {
  const { id } = req.params

  try {
    await prisma.book.delete({
      where: { id: Number(id) }
    })
    res.json({ message: "Book deleted successfully" })
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: "Book not found" })
    }
    console.error("Error deleting book:", error)
    res.status(500).json({ error: "Internal server error" })
  }
}
// GET http://localhost:3000/books 
exports.getBooks = async (req, res) => {
  try {
    const books = await prisma.book.findMany()
    res.json(books);
  } catch (error) {
    console.error("Error fetching books:", error);
    res.status(500).json({ error: "Internal server error" })
  }
}
// GET http://localhost:3000/books/3 
exports.getBookById = async (req, res) => {
  const { id } = req.params

  try {
    const book = await prisma.book.findUnique({
      where: { id: Number(id) }
    })

    if (!book) {
      return res.status(404).json({ error: "Book not found" })
    }

    res.json(book)
  } catch (error) {
    console.error("Error fetching book by ID:", error)
    res.status(500).json({ error: "Internal server error" })
  }
}
localhost