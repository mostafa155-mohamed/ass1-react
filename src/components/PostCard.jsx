
import { Link } from "react-router-dom";
import { Clock } from "lucide-react";

export default function PostCard({ post, list = false }) {
  return (
    <article className={list ? "post-card list-card" : "post-card"}>

      <Link to={`/blog/${post.slug}`}>
        <img
          src={post.image}
          alt={post.title}
          className="post-image"
        />
      </Link>

      <div className="post-content">

        <span className="category">
          {post.category}
        </span>

        <h3>
          <Link to={`/blog/${post.slug}`}>
            {post.title}
          </Link>
        </h3>

        <p>{post.description}</p>

        <div className="post-meta">

          <div className="author-info">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="author-avatar"
            />

            <span>{post.author.name}</span>
          </div>

          <span>{post.date}</span>

          <span>
            <Clock size={14} />
            {post.readTime}
          </span>

        </div>

        <Link
          to={`/blog/${post.slug}`}
          className="read-more"
        >
          اقرأ المزيد ←
        </Link>

      </div>
    </article>
  );
}
