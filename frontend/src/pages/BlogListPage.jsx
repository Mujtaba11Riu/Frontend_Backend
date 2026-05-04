import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Tabs from '../components/Tabs';
import BlogCard from '../components/BlogCard';

function BlogListPage() {
  const [filter, setFilter] = useState('all');
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/blogs')
      .then(res => res.json())
      .then(data => setBlogs(data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="container">Loading blogs...</div>;

  const filtered = filter === 'all' ? blogs : blogs.filter(b => b.category === filter);
  const pinnedPost = blogs.find(b => b.pinned === true);

  return (
    <div className="container">
      <div className="blog-header">
        <h1>📝 Welcome to My Blog</h1>
        <p>Cybersecurity insights, labs, and CTF writeups</p>
        <Link to="/" className="back-home">← Back to Portfolio</Link>
      </div>
      {pinnedPost && (
        <div className="pinned-card">
          <div className="pinned-badge">📌 Pinned</div>
          <h3>{pinnedPost.title}</h3>
          <p>{pinnedPost.excerpt}</p>
          <Link to={`/post/${pinnedPost.id}`}>Read Full →</Link>
        </div>
      )}
      <Tabs currentFilter={filter} onFilterChange={setFilter} />
      <div className="posts-grid">
        {filtered.map(blog => <BlogCard key={blog.id} post={blog} />)}
      </div>
      <div className="footer">Syed Mujtaba Zaidi – Ethical Hacking & Cybersecurity</div>
    </div>
  );
}
export default BlogListPage;