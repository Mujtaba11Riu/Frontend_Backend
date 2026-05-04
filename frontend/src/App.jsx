import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './styles/blog.css';
import BlogListPage from './pages/BlogListPage';
import BlogPostPage from './pages/BlogPostPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<BlogListPage />} />   {/* ← home par blogs */}
        <Route path="/post/:id" element={<BlogPostPage />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;