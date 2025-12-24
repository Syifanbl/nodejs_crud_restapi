import db from "../config/db.js";

// 1. menampilkan semua data products
// SQL: SELECT * FROM products
export const getProducts = (req, res) => {
    db.query("SELECT * FROM products", (err, result) => {
        if (err) return res.status(500).json({ message: err });
        res.json(result);
    });
};

// 2. menyimpan data product
// SQL: INSERT INTO products (name, price, category_id) VALUES (?, ?, ?)
export const insertProduct = (req, res) => {
    const { name, price, category_id } = req.body;

    db.query(
        "INSERT INTO products (name, price, category_id) VALUES (?, ?, ?)",
        [name, price, category_id],
        (err, results) => {
            if (err) return res.status(500).json({ message: err });
            res.status(201).json({ message: "Product berhasil ditambahkan!" });
        }
    );
};

// 3. menampilkan data product berdasarkan id
// SQL: SELECT * FROM products WHERE id=?
export const showProduct = (req, res) => {
    const { id } = req.params;

    db.query(
        "SELECT * FROM products WHERE id = ?",
        [id],
        (err, result) => {
            if (err) return res.status(500).json({ message: err });

            if (result.length === 0) {
                return res.status(404).json({ message: "Product tidak ditemukan" });
            }

            res.json(result[0]);
        }
    );
};

// 4. update data product berdasarkan id
// SQL: UPDATE products SET name=?, price=?, category_id=? WHERE id=?
export const updateProduct = (req, res) => {
    const { id } = req.params;
    const { name, price, category_id } = req.body;

    db.query(
        "UPDATE products SET name = ?, price = ?, category_id = ? WHERE id = ?",
        [name, price, category_id, id],
        (err, results) => {
            if (err) return res.status(500).json({ message: err });
            res.json({ message: "Product berhasil diupdate!" });
        }
    );
};

// 5. delete data product berdasarkan id
// SQL: DELETE FROM products WHERE id=?
export const deleteProduct = (req, res) => {
    const { id } = req.params;

    db.query(
        "DELETE FROM products WHERE id = ?",
        [id],
        (err, results) => {
            if (err) return res.status(500).json({ message: err });
            res.json({ message: "Product berhasil dihapus!" });
        }
    );
};
