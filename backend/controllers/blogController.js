const supabase = require('../config/db');

const getAllBlogs = async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('blogs')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) throw error;

        // Format to match frontend expectations
        const formatted = data.map(blog => ({
            id: blog.id,
            title: blog.summary,           // summary as title
            excerpt: blog.summary,         // summary as excerpt
            content: blog.content,
            category: 'General',           // default category
            pinned: false,                 // default pinned false
            date: blog.created_at ? new Date(blog.created_at).toISOString().split('T')[0] : null
        }));

        res.json(formatted);
    } catch (err) {
        console.error('Error in getAllBlogs:', err.message);
        res.status(500).json({ error: 'Database error' });
    }
};

const getBlogById = async (req, res) => {
    const { id } = req.params;
    try {
        const { data, error } = await supabase
            .from('blogs')
            .select('*')
            .eq('id', id)
            .single();

        if (error) {
            if (error.code === 'PGRST116')
                return res.status(404).json({ error: 'Blog not found' });
            throw error;
        }

        const formatted = {
            id: data.id,
            title: data.summary,
            excerpt: data.summary,
            content: data.content,
            category: 'General',
            pinned: false,
            date: data.created_at ? new Date(data.created_at).toISOString().split('T')[0] : null
        };

        res.json(formatted);
    } catch (err) {
        console.error('Error in getBlogById:', err.message);
        res.status(500).json({ error: 'Database error' });
    }
};

module.exports = { getAllBlogs, getBlogById };