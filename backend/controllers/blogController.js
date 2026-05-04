const { poolPromise, sql } = require('../config/db');

const getAllBlogs = async (req, res) => {
    try {
        const pool = await poolPromise;
        const result = await pool.request()
            .query(`SELECT id, title, category, excerpt, pinned, 
                    FORMAT(date, 'yyyy-MM-dd') as date 
                    FROM Blogs ORDER BY pinned DESC, date DESC`);
        res.json(result.recordset);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
};

const getBlogById = async (req, res) => {
    const { id } = req.params;
    try {
        const pool = await poolPromise;
        const result = await pool.request()
            .input('id', sql.Int, id)
            .query('SELECT * FROM Blogs WHERE id = @id');
        if (result.recordset.length === 0)
            return res.status(404).json({ error: 'Blog not found' });
        res.json(result.recordset[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
};

module.exports = { getAllBlogs, getBlogById };