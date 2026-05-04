import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

function BlogPostPage() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://localhost:5000/api/blogs/${id}`)
      .then(res => res.json())
      .then(data => setPost(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="container">Loading post...</div>;
  if (!post) return <div className="container">Post not found</div>;

  return (
    <div className="container post-container">
      <Link to="/blogs" className="back-to-blog">← Back to all blogs</Link>
      <article>
        <div className="article-header">
          <div className="tag-row"><span className="tag">{post.category}</span></div>
          <h1>{post.title}</h1>
          <div className="article-meta">
            <span>{post.date}</span> · <span>Syed Mujtaba Zaidi</span>
          </div>
        </div>
        <div className="blog-content" dangerouslySetInnerHTML={{ __html: post.content }} />
      </article>
      <div className="footer">Syed Mujtaba Zaidi – Ethical Hacking</div>
    </div>
  );
}
export default BlogPostPage;