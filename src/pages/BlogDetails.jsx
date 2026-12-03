
import { useParams, Link } from "react-router-dom";
import { posts } from "../data/posts";
import NotFound from "./NotFound";

export default function BlogDetails() {

  const { slug } = useParams();

  const post = posts.find(item => item.slug === slug);

  if (!post) {
    return <NotFound />;
  }

  return (
    <main className="details-page">

      <div className="details-container">

        <Link to="/blog" className="back-link">
          → العودة إلى المدونة
        </Link>

        <span className="category">
          {post.category}
        </span>

        <h1>{post.title}</h1>

        <div className="details-meta">
          <span>{post.author}</span>
          <span>{post.date}</span>
          <span>{post.readTime}</span>
        </div>

        <img
          src={post.image}
          alt={post.title}
          className="details-image"
/>

        <p className="details-description">
          {post.description}
        </p>

        <div className="details-content">
          {post.content}
        </div>

      </div>

    </main>
  );
}
