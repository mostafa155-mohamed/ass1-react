
import { Link } from "react-router-dom";
import { posts } from "../data/posts";
import PostCard from "../components/PostCard";

export default function Home() {
  return (
    <main>

      <section className="hero">
        <div className="hero-content"> <span className="hero-label"> مرحباً بك في عالم عدسة </span>
         <h1>اكتشف العالم<span> بعين مختلفة</span> </h1>
          <p> وجهتك الأولى لتعلم فن التصوير الفوتوغرافي. نصائح ملهمة ودروس عملية وحكايات يرويها الضوء.</p>
          <Link to="/blog" className="main-button"> استكشف المقالات ← </Link>
        </div>
      </section>

      <section className="section" id="about">
        <div className="section-title">
          <span>لماذا عدسة؟</span>
          <h2>شغفك بالتصوير يستحق أن يكبر</h2>
        </div>
        <div className="features">
          <div className="feature">
            <h3>تعلم من الخبراء</h3>
            <p>دروس واضحة ونصائح عملية للمبتدئين والمحترفين.</p>
          </div>
          <div className="feature">
            <h3>أطلق إبداعك</h3>
            <p>اكتشف تقنيات وأفكاراً جديدة للتصوير.</p>
          </div>
          <div className="feature">
            <h3>مجتمع المصورين</h3>
            <p>شارك شغفك وتعلم من تجارب الآخرين.</p>
          </div>
        </div>
      </section>

      <section className="section">

        <div className="section-title">
          <span>اكتشف الجديد</span>
          <h2>أحدث المقالات</h2>
        </div>

        <div className="posts-grid">
          {posts.slice(0, 3).map(post => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>

        <div className="center">
          <Link to="/blog" className="main-button "> عرض كل المقالات  </Link>
        </div>

      </section>

    </main>
  );
}
