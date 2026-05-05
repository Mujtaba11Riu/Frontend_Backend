const supabase = require('../config/db');

const getAllBlogs = async (req, res) => {
    try {
        console.log("Fetching all blogs...");
        
        const { data, error } = await supabase
            .from('blogs')
            .select('id, summary, created_at');   // sirf summary

        if (error) {
            console.error("Supabase error:", error);
            return res.status(500).json({ error: error.message });
        }

        console.log("Data from Supabase:", data);
        
        // Directly return raw data
        res.json(data);
    } catch (err) {
        console.error("Catch error:", err);
        res.status(500).json({ error: err.message });
    }
};

const getBlogById = async (req, res) => {
    const { id } = req.params;
    try {
        const { data, error } = await supabase
            .from('blogs')
            .select('id, summary, content, created_at')
            .eq('id', id)
            .single();

        if (error) {
            if (error.code === 'PGRST116')
                return res.status(404).json({ error: 'Blog not found' });
            throw error;
        }

        res.json(data);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
};

module.exports = { getAllBlogs, getBlogById };