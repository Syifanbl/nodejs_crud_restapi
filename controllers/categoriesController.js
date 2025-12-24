import db from "../config/db.js";

// 1. menampilkan semua data categories
// SQL: SELECT * FROM categories
export const getCategories = (req, res) => {
    db.query("SELECT * FROM categories", (err, result) => {
        if (err) return res.status(500).json({ message: err });
        res.json(result);
    });
};

// 2. menyimpan data category
// SQL: INSERT INTO categories (name) VALUES (?)
export const insertCategory = (req, res) => {
    const { name } = req.body;

    db.query(
        "INSERT INTO categories (name) VALUES (?)",
        [name],
        (err, results) => {
            if (err) return res.status(500).json({ message: err });
            res.status(201).json({ message: "Category berhasil ditambahkan!" });
        }
    );
};

// 3. menampilkan data category berdasarkan id
// SQL: SELECT * FROM categories WHERE id=?
export const showCategory = (req, res) => {
    const { id } = req.params;

    db.query(
        "SELECT * FROM categories WHERE id = ?",
        [id],
        (err, result) => {
            if (err) return res.status(500).json({ message: err });

            if (result.length === 0) {
                return res.status(404).json({ message: "Category tidak ditemukan" });
            }

            res.json(result[0]);
        }
    );
};

// 4. update data category berdasarkan id
// SQL: UPDATE categories SET name=? WHERE id=?
export const updateCategory = (req, res) => {
    const { id } = req.params;
    const { name } = req.body;

    db.query(
        "UPDATE categories SET name = ? WHERE id = ?",
        [name, id],
        (err, results) => {
            if (err) return res.status(500).json({ message: err });
            res.json({ message: "Category berhasil diupdate!" });
        }
    );
};

// 5. delete data category berdasarkan id
// SQL: DELETE FROM categories WHERE id=?
export const deleteCategory = (req, res) => {
    const { id } = req.params;

    db.query(
        "DELETE FROM categories WHERE id = ?",
        [id],
        (err, results) => {
            if (err) return res.status(500).json({ message: err });
            res.json({ message: "Category berhasil dihapus!" });
        }
    );
};
