const prisma = require("../lib/prisma")

// POST http://localhost:3000/categorys
exports.createCategory = async (req, res) => {
    const { name } = req.body
    try {
        const book = await prisma.category.create({
            data: {
                name
            }
        })
        res.status(201).json(category)
    } catch (error) {
        console.error("Error creating category:", error)
        res.status(500).json({ error: "Internal server error" })
    }
}

// GET http://localhost:3000/categorys
exports.getCategorys = async (req, res) => {
    try {
        const categorys = await prisma.book.findMany()
        res.json(categorys)
    } catch (error) {
        console.error("Error fetching category:", error)
        res.status(500).json({ error: "Internal server error" })
    }
}

// GET http://localhost:3000/categorys/3
exports.getCategoryById = async (req, res) => {
    const { id } = req.params
    try {
        const category = await prisma.book.findUnique({
            where: { id: Number(id) }
        })
        if (!category) {
            return res.status(404).json({ error: "Book not found" })
        }
        res.json(category)
    } catch (error) {
        console.error("Error fetching book by ID:", error)
        res.status(500).json({ error: "Internal server error" })
    }
}